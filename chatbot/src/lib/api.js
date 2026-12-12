// ---------------------------------------------------------------
// Real backend client. Talks to the FastAPI server (api.py) which
// runs Ollama + Chroma on your own PC.
// ---------------------------------------------------------------

export const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Exam baseline is fixed on the server (llama3.1:8b, top-k 4, agent prompt unchanged).
// The UI sends only the question, exactly as typed.

async function failure(res) {
  const body = await res.json().catch(() => null);
  return new Error(typeof body?.detail === "string" ? body.detail : `HTTP ${res.status}`);
}

/**
 * Returns { kind: "answer" | "nomatch", text, sources: [{file, snippet}], searches }
 * Throws on request failure (App shows the error state with Retry).
 */
export async function askKuromi({ question }) {
  const res = await fetch(`${API}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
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