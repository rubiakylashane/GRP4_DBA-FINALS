// ---------------------------------------------------------------
// Real backend client. Talks to the FastAPI server (api.py) which
// runs Ollama + Chroma on your own PC.
// ---------------------------------------------------------------

export const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Must match model tags you have pulled in Ollama (run `ollama list`).
export const MODELS = [
  { id: "llama3.1:8b", label: "Llama 3.1 (8B)" },
  { id: "llama3.2:3b", label: "Llama 3.2 (3B)" },
];

export const DEFAULT_SETTINGS = { model: MODELS[0].id, topK: 4, strict: true };

const GREETING = /^(hi+|hello+|hey+|yo|thanks?|thank you|salamat|kumusta|good (morning|afternoon|evening))\b/i;
// Short greetings / thanks are answered directly, with NO search.
export const isSmallTalk = (q) => q.trim().split(/\s+/).length <= 4 && GREETING.test(q.trim());

async function failure(res) {
  const body = await res.json().catch(() => null);
  return new Error(typeof body?.detail === "string" ? body.detail : `HTTP ${res.status}`);
}

/**
- Returns { kind: "answer" | "nomatch", text, sources: [{file, snippet}], searches }
- Throws on request failure (App shows the error state with Retry).
 */
export async function askKuromi({ question, files, settings }) {
  if (isSmallTalk(question)) {
    return {
      kind: "answer",
      text: "Hi! I'm Kuromi. Ask me anything about your docs.",
      sources: [],
      searches: [],
    };
  }
  const model = MODELS.some((m) => m.id === settings.model) ? settings.model : MODELS[0].id;
  const res = await fetch(`${API}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      question,
      model,
      top_k: settings.topK,
      strict: settings.strict,
      files: files.filter((f) => f.active).map((f) => f.name),
    }),
  });
  if (!res.ok) throw await failure(res);
  return res.json();
}

// Names of the files currently in the server's index.
export async function listFiles() {
  const res = await fetch(`${API}/files`);
  if (!res.ok) throw await failure(res);
  return (await res.json()).files;
}

export async function uploadFile(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API}/upload`, { method: "POST", body: form });
  if (!res.ok) throw await failure(res);
  return res.json(); // { name }
}

export async function deleteFile(name) {
  const res = await fetch(`${API}/files/${encodeURIComponent(name)}`, { method: "DELETE" });
  if (!res.ok) throw await failure(res);
}