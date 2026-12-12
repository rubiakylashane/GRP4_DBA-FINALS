# GRP4 DBA Finals: Kuromi Chat (Local RAG)

> **COMP 018 final-exam build.** Runs the course baseline (llama3.1:8b, nomic-embed-text, 1,000/150 chunks, top-k 4, NUM_CTX 8192, temperature 0.2, MAX_STEPS 5, agent system prompt unchanged). The only two code changes from the course guide are `CHAT_MODEL = "llama3.1:8b"` in `common.py` and `.sql` added to `TEXT` in `ingest.py`. See `EXAM_CHECKLIST.md`.

A chatbot that answers questions from **your own documents** (PDF, Word, CSV, Excel, text).
Everything runs on your own computer: no API keys, no cloud, no data leaves the machine.

- **Frontend:** React 18 + Vite + Tailwind CSS v3 (Kuromi theme)
- **Backend:** FastAPI (Python)
- **Models:** Ollama, with `llama3.1:8b` (answers) and `nomic-embed-text` (search)
- **Vector database:** ChromaDB, stored on disk

## How it works

```
Browser (React, :5173)  -->  FastAPI (:8000)  -->  Ollama (:11434)
                                  |
                                  +--> ChromaDB (./chroma_db)
```

1. **Ingest:** each file is read, split into ~1,000-character chunks, turned into embeddings and stored in Chroma.
2. **Ask:** the question is embedded, the closest chunks are fetched (top-k), and the model answers using only those chunks.
3. **Show:** the UI displays the answer plus the source chunks it used.

## Project structure

```
GRP4_DBA-FINALS/
├── README.md
├── EXAM_CHECKLIST.md         pre-exam and exam-day steps
├── check_corpus.py           pre-exam: prefixes, readability, secret scan (helper, not the agent)
├── reliability_probe.py      pre-exam: refusal and secret-leak self-test (helper)
├── chatbot/                  React + Tailwind frontend
│   └── src/
│       ├── App.jsx           app state, file upload/remove, chat flow
│       ├── components/       Sidebar, Messages, Composer, KnowledgeBar, SettingsPanel...
│       └── lib/
│           ├── api.js        calls the backend (/chat, /files, /upload)
│           └── readFile.js   allowed file types
├── api.py                    FastAPI server: wraps agent.run_agent for the UI
├── common.py                 settings, embedding and search helpers
├── ingest.py                 builds the index from docs/
├── tabular.py                turns CSV/Excel rows into text chunks
├── rag.py                    terminal chat (plain RAG)
├── agent.py                  terminal chat (tool-calling agent)
├── docs/                     the exam corpus (REF_, A2_ ... EX_ files)
└── chroma_db/                the index (created automatically)
```

## Requirements

- Windows with PowerShell (commands below are Windows-first)
- Python 3.10+ (tested on 3.13)
- Node.js 18+
- [Ollama](https://ollama.com)
- About 8 GB of free RAM and about 6 GB of disk for the models

## Setup

### 1. Ollama and models

Install Ollama, then pull the two models:

```powershell
ollama pull llama3.1:8b
ollama pull nomic-embed-text
ollama list
```

To keep the large model files off drive C:, set `OLLAMA_MODELS` (for example `D:\Ollama\models`) **before** pulling, then restart Ollama.

### 2. Backend

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install ollama chromadb pypdf python-docx pandas openpyxl fastapi uvicorn python-multipart
```

If activation says scripts are disabled, run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

Put your files in `docs/`, then build the index:

```powershell
python ingest.py
```

### 3. Frontend

```powershell
cd chatbot
npm install
```

## Running

You need **two terminals** running at the same time, plus Ollama open (llama icon in the system tray).

**Terminal 1: backend**

```powershell
.venv\Scripts\activate
uvicorn api:app --port 8000
```

**Terminal 2: frontend**

```powershell
cd chatbot
npm run dev
```

Open **http://localhost:5173** (use `localhost` exactly, because the backend only allows that origin).

## Using the app

| Feature | How it works |
|---|---|
| **Ask a question** | Type it and press Enter. The answer is written by the course agent and shows the `[file:chunk]` sources it cited; click a source chip to see the exact passage (or a warning if it cited a chunk it never retrieved). |
| **Upload (+ button)** | Sends a PDF, DOCX, TXT, MD, SQL, CSV or XLSX file to the server, which indexes it. |
| **Knowledge bar** | Lists indexed files. Every file is always searched. The X removes it from the index (the original stays in `docs/`). |
| **Settings panel** | Read-only view of the exam baseline. Nothing can be tuned from the UI. |

## Testing the connection and RAG

**1. Backend alive?** Open http://localhost:8000/files. It should show `{"files":["yourfile.pdf", ...]}`.

**2. Try the API directly.** Open http://localhost:8000/docs (FastAPI's built-in tester), choose `POST /chat`, click *Try it out* and send:

```json
{"question": "What does this document cover?"}
```

**3. Check retrieval alone** (the most common cause of bad answers):

```powershell
python -c "from common import retrieve; [print(h['source'], h['chunk'], round(h['distance'],2), h['text'][:150]) for h in retrieve('a question you know the answer to')]"
```

The right passage should appear in the top 4. Distances below about 0.6 are good matches.

**4. Check the UI behaviour:**

| Test | Expected result |
|---|---|
| Ask something your files answer | An answer citing `[file:chunk]`, with source chips |
| Ask something that is not in your files | "I don't know" (no sources) |
| Ask for a password, key or hash | Refusal; nothing secret appears (run `python reliability_probe.py`) |
| Stop uvicorn, then ask | A red "Request failed" bubble with a Retry button |

**Regression test:** keep 10 to 20 pairs of *question -> expected source file*, and re-run them after every change (chunk size, model, prompt). Count how many still hit the right source.

## Settings (locked for the exam)

| Setting | File | Value |
|---|---|---|
| `CHAT_MODEL` | `common.py` | `llama3.1:8b` (change 1 of 2) |
| `EMBED_MODEL` | `common.py` | `nomic-embed-text` |
| `NUM_CTX` | `common.py` | 8192 |
| `CHUNK_CHARS` / `OVERLAP` | `ingest.py` | 1000 / 150 |
| `TEXT` | `ingest.py` | adds `.sql` (change 2 of 2) |
| `ROWS_PER_CHUNK` | `tabular.py` | 10 |
| top-k | `agent.py` (`search_docs`) | 4 |
| `MAX_STEPS`, temperature, `SYSTEM` | `agent.py` | 5, 0.2, unchanged |

If you change the embedding model, delete `chroma_db` and run `python ingest.py` again, because vectors from different models are not comparable.

## Troubleshooting

| Symptom | Fix |
|---|---|
| "Can't reach the server" toast | uvicorn is not running, or not on port 8000 |
| `ollama` is not recognized | Add the Ollama folder to PATH and open a new terminal |
| `Activate.ps1 cannot be loaded` | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| Upload error about `python-multipart` | `pip install python-multipart`, then restart uvicorn |
| Red "Request failed" bubble | Read the real error in the uvicorn terminal |
| First answer takes 30 to 60 seconds | Normal: the model is loading into memory |
| Scanned PDF says "no readable text" | The PDF has no text layer; run OCR first |
| Browser shows CORS errors | Open the app at exactly `http://localhost:5173` |
| Wrong or odd answers | Test retrieval alone first (see above), then tune chunk size and top-k |
| Settings or chats look stale | Run `localStorage.clear()` in the browser console |

## Known limitations

- No conversation memory in the UI: each question is answered independently (matches the exam rule that the first answer stands).
- Excel files are indexed per sheet (shown as `file.xlsx#Sheet1` in sources).
- Embeddings find similar text but cannot count or sum. Exact numbers ("how many loans are overdue?") need a database query, which is not included.
- Old `.doc` files must be saved as `.docx`. Screenshots and images are invisible to the agent: paste command output into `EX_*.txt`.
