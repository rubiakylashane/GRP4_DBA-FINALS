# GRP4 DBA Finals: Kuromi Chat (Local RAG)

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
├── chatbot/                  React + Tailwind frontend
│   └── src/
│       ├── App.jsx           app state, file upload/remove, chat flow
│       ├── components/       Sidebar, Messages, Composer, KnowledgeBar, SettingsPanel...
│       └── lib/
│           ├── api.js        calls the backend (/chat, /files, /upload)
│           └── readFile.js   allowed file types
└── backend/                  Python backend
    ├── api.py                FastAPI server used by the UI
    ├── common.py             settings, embedding and search helpers
    ├── ingest.py             builds the index from docs/
    ├── tabular.py            turns CSV/Excel rows into text chunks
    ├── rag.py                terminal chat (plain RAG)
    ├── agent.py              terminal chat (tool-calling agent)
    ├── docs/                 your source files
    └── chroma_db/            the index (created automatically)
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
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install ollama chromadb pypdf python-docx pandas openpyxl fastapi uvicorn python-multipart
```

If activation says scripts are disabled, run once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

Put your files in `backend/docs/`, then build the index:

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
cd backend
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
| **Ask a question** | Type it and press Enter. Answers show the source files used; click a source chip to see the exact passage. |
| **Upload (+ button)** | Sends a PDF, DOCX, TXT, MD, CSV or XLSX file to the server, which indexes it. The first upload can take a while. |
| **Knowledge bar** | Lists indexed files. Click one to switch it on or off for answers. The X removes it from the index (the original stays in `docs/`). |
| **Top-K Chunks** | How many passages are fetched per question (1 to 10). |
| **Strict Grounding** | ON: answers only from your files, otherwise "Not found in your docs". OFF: may fall back to the model's general knowledge. |

## Testing the connection and RAG

**1. Backend alive?** Open http://localhost:8000/files. It should show `{"files":["yourfile.pdf", ...]}`.

**2. Try the API directly.** Open http://localhost:8000/docs (FastAPI's built-in tester), choose `POST /chat`, click *Try it out* and send:

```json
{"question": "What does this document cover?", "top_k": 4, "strict": true, "files": ["yourfile.pdf"]}
```

**3. Check retrieval alone** (the most common cause of bad answers):

```powershell
cd backend
python -c "from common import retrieve; [print(h['source'], h['chunk'], round(h['distance'],2), h['text'][:150]) for h in retrieve('a question you know the answer to')]"
```

The right passage should appear in the top 4. Distances below about 0.6 are good matches.

**4. Check the UI behaviour:**

| Test | Expected result |
|---|---|
| Ask something your files answer | An answer with source chips; clicking a chip shows the passage |
| Ask something that is not in your files (Strict ON) | A "Not found in your docs" bubble |
| Switch every file off, then ask | "There's no active knowledge file yet" |
| Switch Strict OFF and ask something general | A general answer |
| Type "Hi" | A greeting with no search (no `POST /chat` line appears in the backend terminal) |
| Stop uvicorn, then ask | A red "Request failed" bubble with a Retry button |

**Regression test:** keep 10 to 20 pairs of *question -> expected source file*, and re-run them after every change (chunk size, model, prompt). Count how many still hit the right source.

## Settings you can tune

| Setting | File | Default | Change it when |
|---|---|---|---|
| `MAX_DISTANCE` | `backend/api.py` | 0.75 | Strict mode says "not found" too often (raise to about 0.85), or answers from unrelated text (lower to about 0.65) |
| `CHUNK_CHARS` / `OVERLAP` | `backend/ingest.py` | 1000 / 150 | The right file is found but the wrong passage (try 500 to 1500). Re-run ingest afterwards. |
| `NUM_CTX` | `backend/common.py` | 8192 | Answers are cut off or the context is ignored (try 16384 if memory allows) |
| `CHAT_MODEL` | `backend/common.py` | `llama3.1:8b` | You want a different Ollama model |
| `MODELS` | `chatbot/src/lib/api.js` | Llama 3.1 (8B) | You pull more models and want them in the dropdown |

If you change the embedding model, delete `backend/chroma_db` and run `python ingest.py` again, because vectors from different models are not comparable.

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

- No conversation memory: each question is answered independently.
- Excel files are indexed per sheet (shown as `file.xlsx#Sheet1` in sources).
- Embeddings find similar text but cannot count or sum. Exact numbers ("how many loans are overdue?") need a database query, which is not included.
- Old `.doc` files must be saved as `.docx`.

## Possible next steps

- Conversation memory (send recent messages with each question)
- Streaming answers token by token
- Reranking (fetch 20 chunks, keep the best 4) for better accuracy
- Hybrid keyword + vector search for exact IDs and codes
- PostgreSQL tool for exact numbers