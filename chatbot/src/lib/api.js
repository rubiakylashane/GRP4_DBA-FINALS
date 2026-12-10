// ---------------------------------------------------------------
// Mock Kuromi "backend". Everything runs in the browser.
// Replace askKuromi() with a real call to your server (see TODO).
// ---------------------------------------------------------------

// Edit this list to match the models your backend supports.
export const MODELS = [
  { id: "model-fast", label: "Fast (small model)" },
  { id: "model-balanced", label: "Balanced" },
  { id: "model-smart", label: "Smart (large model)" },
];

export const DEFAULT_SETTINGS = { model: MODELS[0].id, topK: 4, strict: true };

const STOP = new Set(
  "the and for are was were what who how why when where which with that this from have has had you your can could would should about into than then them they their there will just not but all any our out use used using is it of to in on a an as at be by or if do does did me my we i".split(" ")
);

const tokenize = (s) =>
  (s.toLowerCase().match(/[a-z0-9À-ɏ]+/g) || []).filter((w) => w.length > 2 && !STOP.has(w));

// One chunk per paragraph. Only paragraphs longer than `size` are split (by sentence).
export function chunkText(text, size = 500) {
  const chunks = [];
  for (const para of text.split(/\n\s*\n/)) {
    const p = para.trim();
    if (!p) continue;
    if (p.length <= size) {
      chunks.push(p);
      continue;
    }
    let cur = "";
    for (const sent of p.match(/[^.!?\n]+[.!?]*\s*/g) || [p]) {
      if ((cur + sent).length > size && cur) {
        chunks.push(cur.trim());
        cur = "";
      }
      cur += sent;
    }
    if (cur.trim()) chunks.push(cur.trim());
  }
  return chunks;
}

// Keyword-overlap retrieval over the ACTIVE knowledge files, top_k best chunks.
export function retrieve(question, files, topK) {
  const q = new Set(tokenize(question));
  if (q.size === 0) return [];
  const hits = [];
  for (const f of files.filter((f) => f.active)) {
    for (const chunk of chunkText(f.text)) {
      const words = new Set(tokenize(chunk));
      let overlap = 0;
      q.forEach((w) => words.has(w) && overlap++);
      if (overlap > 0) hits.push({ file: f.name, text: chunk, score: overlap / q.size });
    }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, topK);
}

const GREETING = /^(hi+|hello+|hey+|yo|thanks?|thank you|salamat|kumusta|good (morning|afternoon|evening))\b/i;
// Short greetings / thanks are answered directly, with NO search.
export const isSmallTalk = (q) => q.trim().split(/\s+/).length <= 4 && GREETING.test(q.trim());

// "What is the penalty and who approves waivers?" -> 2 sub-questions (one search each).
export function splitQuestion(q) {
  const parts = q
    .split(/\?|;|\s+and\s+/i)
    .map((p) => p.trim())
    .filter((p) => tokenize(p).length >= 1);
  return parts.length > 1 ? parts : [q];
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Returns { kind: "answer" | "nomatch", text, sources: [{file, snippet}] }
 * Throws on request failure (App shows the error state with Retry).
 */
export async function askKuromi({ question, files, settings }) {
  // TODO: replace everything below with your real backend call, e.g.
  //
  // const res = await fetch("/api/chat", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({
  //     question,
  //     model: settings.model,
  //     top_k: settings.topK,
  //     strict: settings.strict,
  //     files: files.filter((f) => f.active).map((f) => f.name),
  //   }),
  // });
  // if (!res.ok) throw new Error("Request failed");
  // return await res.json(); // { kind, text, sources }

  await delay(1200);
  if (question.includes("#error")) throw new Error("Simulated failure"); // test hook

  if (isSmallTalk(question)) {
    console.info("[Kuromi] small talk -> no search");
    return {
      kind: "answer",
      text: "Hi! I'm Kuromi. Ask me anything about your docs.",
      sources: [],
      searches: [],
    };
  }

  const active = files.filter((f) => f.active);
  const queries = splitQuestion(question);
  const perQuery = Math.max(1, Math.ceil(settings.topK / queries.length));
  const searches = [];
  const seen = new Set();
  let hits = [];
  for (const q of queries) {
    const found = retrieve(q, files, perQuery);
    console.info(`[Kuromi] search "${q}" ->`, found.map((h) => `${h.file} (${h.score.toFixed(2)})`));
    searches.push({ query: q, hits: found.length });
    for (const h of found) {
      const key = h.file + h.text;
      if (!seen.has(key)) {
        seen.add(key);
        hits.push(h);
      }
    }
  }
  hits = hits.sort((a, b) => b.score - a.score).slice(0, settings.topK);

  if (hits.length === 0) {
    if (settings.strict) {
      return {
        kind: "nomatch",
        text: active.length
          ? "I couldn't find anything about that in your active knowledge files. Try rephrasing, or turn on another file."
          : "There's no active knowledge file yet. Upload one with the + button (or switch one on) so I can answer from it.",
        sources: [],
        searches,
      };
    }
    return {
      kind: "answer",
      text: "(General answer from the model goes here — nothing matched your files.)",
      sources: [],
      searches,
    };
  }

  return {
    kind: "answer",
    text: hits
      .slice(0, 2)
      .map((h) => h.text)
      .join("\n\n"),
    sources: hits.map((h) => ({
      file: h.file,
      snippet: h.text.length > 220 ? h.text.slice(0, 220) + "…" : h.text,
    })),
    searches,
  };
}