import { useEffect, useRef, useState } from "react";
import kuromiThink from "../assets/KUROMI_THINK.png";
import kuromiAnswer from "../assets/KUROMI_ANSWER.png";
import { CopyIcon, CheckIcon, FileIcon } from "./Icons.jsx";

function UserBubble({ text, onEdit }) {
  const [copied, setCopied] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(text);

  useEffect(() => {
    setDraft(text);
  }, [text]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleSave = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setEditing(false);
    if (trimmed !== text && typeof onEdit === "function") {
      onEdit(trimmed);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === "Escape") {
      setDraft(text);
      setEditing(false);
    }
  };

  return (
    <div className="flex flex-col items-end">
      {editing ? (
        <div className="w-full max-w-[65%] rounded-xl border border-kuromi-periwinkle/60 bg-kuromi-bubble p-3">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            autoFocus
            className="w-full resize-none rounded-lg bg-black/30 px-2.5 py-2 text-sm text-white outline-none focus:ring-1 focus:ring-kuromi-pink"
          />
          <div className="mt-2 flex justify-end gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                setDraft(text);
                setEditing(false);
              }}
              className="rounded-lg px-2.5 py-1 text-white/70 hover:bg-white/10 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-kuromi-pink/80 px-3 py-1 font-medium text-white hover:bg-kuromi-pink"
            >
              Save &amp; Ask
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="w-fit max-w-[60%] whitespace-pre-wrap rounded-xl bg-kuromi-bubble px-3.5 py-2.5 text-sm leading-relaxed">
            {text}
          </div>

          <div className="mt-1 flex items-center gap-2">
            <button
              type="button"
              onClick={copy}
              className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs text-white/65 hover:bg-white/10 hover:text-white"
            >
              {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
              {copied ? "Copied!" : "Copy"}
            </button>

            {typeof onEdit === "function" && (
              <button
                type="button"
                onClick={() => {
                  setDraft(text);
                  setEditing(true);
                }}
                className="rounded-lg px-2 py-0.5 text-xs text-white/65 hover:bg-white/10 hover:text-white"
              >
                Edit
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function BotBubble({ msg, typing, onRetry }) {
  const [copied, setCopied] = useState(false);
  const [openSrc, setOpenSrc] = useState(null);

  const kind = typing ? "typing" : msg.kind || "answer";

  // one badge per file; keep every snippet used from that file
  const groups = [];
  for (const src of msg?.sources || []) {
    const g = groups.find((x) => x.file === src.file);
    if (g) g.snippets.push(src.snippet);
    else groups.push({ file: src.file, snippets: [src.snippet] });
  }
  const isAnswer = kind === "answer";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(msg.text);
    } catch {
      const t = document.createElement("textarea");
      t.value = msg.text;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const bubbleStyle =
    kind === "error"
      ? "border-2 border-red-400/70 bg-red-950/30"
      : kind === "nomatch"
      ? "border-2 border-kuromi-periwinkle bg-kuromi-bubble"
      : "bg-kuromi-bubble";

  return (
    <div className="flex items-start gap-2">
      <img
        src={isAnswer ? kuromiAnswer : kuromiThink}
        alt=""
        className={`h-12 w-12 shrink-0 object-contain ${isAnswer ? "" : "pixelated"}`}
      />

      {typing ? (
        <div className="mt-3 flex w-fit items-center gap-1.5 rounded-xl border-2 border-kuromi-periwinkle bg-kuromi-bubble px-3.5 py-2.5">
          <span className="dot h-2 w-2 bg-white/70" />
          <span className="dot h-2 w-2 bg-white/70" />
          <span className="dot h-2 w-2 bg-white/70" />
        </div>
      ) : (
        <div className="mt-3 w-fit max-w-[65%]">
          {kind === "nomatch" && <p className="mb-1 text-xs text-kuromi-periwinkle">Not found in your docs</p>}
          {kind === "error" && <p className="mb-1 text-xs text-red-300">Request failed</p>}

          <div className={`w-fit max-w-full whitespace-pre-wrap rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${bubbleStyle}`}>
            {msg.text}
          </div>

          {kind === "error" && (
            <button
              onClick={() => onRetry(msg.question)}
              className="mt-2 rounded-lg border border-red-300/60 px-3 py-1 text-sm hover:bg-red-400/10"
            >
              Retry
            </button>
          )}

          {isAnswer && (
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <button
                onClick={copy}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-white/70 hover:bg-white/10 hover:text-white"
              >
                {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>

              {groups.length > 0 && (
                <>
                  <span className="text-xs text-white/50">Sources:</span>
                  {groups.map((g, i) => (
                    <button
                      key={g.file}
                      onClick={() => setOpenSrc(openSrc === i ? null : i)}
                      className={`flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs transition ${
                        openSrc === i
                          ? "border-kuromi-pink bg-kuromi-active/30"
                          : "border-kuromi-periwinkle/60 hover:border-kuromi-pink"
                      }`}
                    >
                      <FileIcon className="h-3.5 w-3.5" />
                      <span className="max-w-[180px] truncate">{g.file}</span>
                      {g.snippets.length > 1 && <span className="text-white/60">({g.snippets.length})</span>}
                    </button>
                  ))}
                </>
              )}
            </div>
          )}

          {isAnswer && openSrc !== null && groups[openSrc] && (
            <div className="mt-2 space-y-2">
              {groups[openSrc].snippets.map((sn, i) => (
                <blockquote
                  key={i}
                  className="rounded-lg border-l-4 border-kuromi-pink bg-kuromi-bubble/70 px-3 py-2 text-xs text-white/80"
                >
                  {i === 0 && <span className="mb-1 block text-white/50">{groups[openSrc].file}</span>}
                  {sn}
                </blockquote>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Messages({ messages, typing, onRetry, onEditMessage }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="scrollbar-kuromi relative z-10 mx-auto flex h-full w-full max-w-2xl flex-col gap-4 overflow-y-auto px-6 pb-6 pt-24">
      {messages.map((m, i) =>
        m.role === "user" ? (
          <UserBubble
            key={i}
            text={m.text}
            onEdit={onEditMessage ? (newText) => onEditMessage(i, newText) : undefined}
          />
        ) : (
          <BotBubble key={i} msg={m} onRetry={onRetry} />
        )
      )}
      {typing && <BotBubble typing />}
      <div ref={endRef} />
    </div>
  );
}