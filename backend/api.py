# api.py  (replaces the old api.py; serves the Kuromi React UI)
from pathlib import Path

import ollama
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from common import CHAT_MODEL, NUM_CTX, collection, embed
from ingest import TABULAR, TEXT, chunk, index_chunks, read_file
from tabular import read_tabular

DOCS = Path("docs")
DOCS.mkdir(exist_ok=True)

# Cosine distance: lower = closer. Chunks farther than this count as "no match".
# Calibrate with the "[chat] ... distances=" line printed for every question:
# real matches should fall below this value, unrelated questions above it.
# Strict mode says "not found" too often -> raise it. Answers from unrelated text -> lower it.
MAX_DISTANCE = 0.6

STRICT_PROMPT = (
    "You answer questions using only the provided context. "
    "If the context does not contain the answer, reply with exactly: NOT_FOUND. "
    "Be concise. Do not mention chunk numbers."
)
NOT_FOUND_MSG = (
    "I couldn't find anything about that in your active knowledge files. "
    "Try rephrasing, or turn on another file."
)
LOOSE_PROMPT = (
    "Use the provided context when it is relevant. If the context is missing or "
    "does not answer the question, ignore it and answer the question yourself "
    "from general knowledge, starting with: 'Not from your documents:'. "
    "Always give a real answer. Be concise."
)

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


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


def pick_model(requested: str | None) -> str:
    """Use the requested model only if it is installed in Ollama."""
    try:
        installed = {m.model for m in ollama.list().models}
    except Exception:
        return CHAT_MODEL
    return requested if requested in installed else CHAT_MODEL


def search(query: str, k: int, sources: list[str]) -> list[dict]:
    k = max(1, min(k, collection.count()))
    res = collection.query(
        query_embeddings=embed([query]),
        n_results=k,
        where={"source": {"$in": sources}},
    )
    return [
        {"text": doc, "source": meta["source"], "chunk": meta["chunk"], "distance": dist}
        for doc, meta, dist in zip(
            res["documents"][0], res["metadatas"][0], res["distances"][0]
        )
    ]


def nomatch(text: str, searches: list[dict]) -> dict:
    return {"kind": "nomatch", "text": text, "sources": [], "searches": searches}


# ---------- chat ----------
class ChatIn(BaseModel):
    question: str
    model: str | None = None
    top_k: int = 4
    strict: bool = True
    files: list[str] = []  # names of the ACTIVE knowledge files


@app.post("/chat")
def chat(body: ChatIn):
    fmap = files_map()
    sources = sorted({s for name in body.files for s in fmap.get(name, [])})
    if not sources:
        return nomatch(
            "There's no active knowledge file yet. Upload one with the + button "
            "(or switch one on) so I can answer from it.",
            [],
        )

    hits = search(body.question, body.top_k, sources)
    searches = [{"query": body.question, "hits": len(hits)}]
    relevant = [h for h in hits if h["distance"] <= MAX_DISTANCE]
    print(f"[chat] {body.question!r} distances={[round(h['distance'], 2) for h in hits]}")

    if body.strict and not relevant:
        return nomatch(NOT_FOUND_MSG, searches)

    context = "\n\n".join(f"[{h['source']}]\n{h['text']}" for h in relevant) or "(none)"
    resp = ollama.chat(
        model=pick_model(body.model),
        messages=[
            {"role": "system", "content": STRICT_PROMPT if body.strict else LOOSE_PROMPT},
            {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {body.question}"},
        ],
        options={"num_ctx": NUM_CTX, "temperature": 0.2},
    )
    text = resp.message.content.strip()
    if body.strict and (
        "NOT_FOUND" in text
        or text.lower().startswith(("i don't know", "i do not know", "i don’t know"))
    ):
        return nomatch(NOT_FOUND_MSG, searches)  # no source chips on a refusal
    return {
        "kind": "answer",
        "text": text,
        "sources": [
            {
                "file": h["source"],
                "snippet": h["text"] if len(h["text"]) <= 220 else h["text"][:220] + "…",
            }
            for h in relevant
        ],
        "searches": searches,
    }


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