# api.py  (serves the Kuromi React UI)
#
# EXAM BASELINE: /chat runs the course agent (agent.run_agent) unchanged:
# same SYSTEM prompt, search_docs tool, top-k = 4, MAX_STEPS = 5,
# NUM_CTX = 8192, temperature 0.2. No distance filter, no strict/loose
# prompt, no model override. This file only wraps the agent for the browser
# and reads the sources out of the conversation afterwards.
import re
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agent import SYSTEM, run_agent
from common import collection
from ingest import TABULAR, TEXT, chunk, index_chunks, read_file
from tabular import read_tabular

DOCS = Path("docs")
DOCS.mkdir(exist_ok=True)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

NOT_FOUND_START = ("i don't know", "i do not know", "i don’t know")
CITE_RE = re.compile(r"\[([^\[\]\n]+?):\s*(\d+)\]")  # [file:chunk]
# Phrases that mean "the documents don't contain this". Used only to decide whether to show
# the fallback "retrieved, not cited" chips: a refusal must not look like it has evidence.
REFUSAL_RE = re.compile(
    r"(do not know|don'?t know|no relevant|did not (yield|find|return)|"
    r"(could not|couldn'?t|unable to|not able to) find|no information)",
    re.I,
)
HIT_RE = re.compile(r"(?m)^\[([^\[\]\n]+?):(\d+)\] \(distance ([0-9.]+)\)\n")  # search_docs output


# ---------- helpers ----------
def files_map() -> dict[str, set[str]]:
    """file name -> its index sources (an Excel file has one source per sheet)."""
    out: dict[str, set[str]] = {}
    for meta in collection.get(include=["metadatas"])["metadatas"]:
        src = meta["source"]
        out.setdefault(src.split("#")[0], set()).add(src)
    return out


def remove_from_index(name: str):
    for src in files_map().get(name, []):
        collection.delete(where={"source": src})


def _get(m, key):
    return m.get(key) if isinstance(m, dict) else getattr(m, key, None)


def parse_hits(tool_text: str) -> list[dict]:
    """Split one search_docs result back into its chunks."""
    heads = list(HIT_RE.finditer(tool_text))
    hits = []
    for i, h in enumerate(heads):
        end = heads[i + 1].start() if i + 1 < len(heads) else len(tool_text)
        hits.append(
            {
                "file": h.group(1),
                "chunk": int(h.group(2)),
                "distance": float(h.group(3)),
                "text": tool_text[h.end():end].strip(),
            }
        )
    return hits


def snippet(text: str) -> str:
    return text if len(text) <= 220 else text[:220] + "…"


def summarize(history: list, answer: str) -> tuple[list[dict], list[dict]]:
    """Return (sources the answer cited, searches the agent ran)."""
    retrieved: dict[tuple[str, int], dict] = {}
    searches = []
    for m in history:
        if _get(m, "role") == "assistant":
            for call in _get(m, "tool_calls") or []:
                args = dict(call.function.arguments or {})
                searches.append({"query": args.get("query", ""), "k": args.get("k", 4)})
        elif _get(m, "role") == "tool":
            for h in parse_hits(_get(m, "content") or ""):
                retrieved[(h["file"], h["chunk"])] = h

    sources, seen = [], set()
    for file, chunk_no in CITE_RE.findall(answer):
        key = (file, int(chunk_no))
        if key in seen:
            continue
        seen.add(key)
        hit = retrieved.get(key)
        sources.append(
            {
                "file": f"{file}:{chunk_no}",
                "snippet": snippet(hit["text"]) if hit else "(cited, but NOT among the retrieved chunks)",
            }
        )

    if not sources and retrieved and not REFUSAL_RE.search(answer):
        # llama3.1:8b often skips the [file:chunk] format. Show what the agent actually
        # retrieved instead, clearly labelled so it is not mistaken for a citation.
        for (file, chunk_no), hit in list(retrieved.items())[:8]:
            sources.append(
                {
                    "file": f"{file}:{chunk_no}",
                    "snippet": "(retrieved, not cited) " + snippet(hit["text"]),
                }
            )
    return sources, searches


# ---------- chat ----------
class ChatIn(BaseModel):
    question: str
    session_id: str | None = None  # accepted for compatibility; every question is answered fresh


@app.post("/chat")
def chat(body: ChatIn):
    if collection.count() == 0:
        return {
            "kind": "nomatch",
            "text": "The index is empty. Put files in docs/ and run python ingest.py (or upload one with +).",
            "sources": [],
            "searches": [],
        }

    history = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": body.question}]
    answer = (run_agent(history) or "").strip()
    sources, searches = summarize(history, answer)
    print(f"[chat] {body.question!r} searches={searches} cited={[s['file'] for s in sources]}")

    kind = "nomatch" if answer.lower().startswith(NOT_FOUND_START) else "answer"
    return {"kind": kind, "text": answer, "sources": sources if kind == "answer" else [], "searches": searches}


# ---------- knowledge files ----------
@app.get("/files")
def list_files():
    return {"files": sorted(files_map())}


@app.post("/upload")
def upload(file: UploadFile = File(...)):
    name = Path(file.filename or "").name
    ext = Path(name).suffix.lower()
    if ext not in TABULAR | TEXT:
        raise HTTPException(400, f"Unsupported file type: {ext or 'none'}")

    dest = DOCS / name
    dest.write_bytes(file.file.read())
    try:
        remove_from_index(name)  # re-upload replaces the old chunks
        if ext in TABULAR:
            batches = read_tabular(dest)
        else:
            batches = [(name, chunk(read_file(dest)))]
        batches = [(label, chunks) for label, chunks in batches if chunks]
        if not batches:
            raise HTTPException(422, "No readable text found (scanned PDFs need OCR).")
        for label, chunks in batches:
            index_chunks(label, chunks)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(422, f"Couldn't read this file: {e}")
    return {"name": name}


@app.delete("/files/{name}")
def delete_file(name: str):
    """Removes the file from the index only; the original stays in docs/."""
    remove_from_index(Path(name).name)
    return {"deleted": name}