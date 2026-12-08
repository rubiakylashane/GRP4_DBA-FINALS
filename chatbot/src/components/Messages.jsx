import { useEffect, useRef, useState } from "react";
import kuromiThink from "../assets/KUROMI_THINK.png";
import kuromiAnswer from "../assets/KUROMI_ANSWER.png";
import { CopyIcon, CheckIcon, FileIcon } from "./Icons.jsx";

function UserBubble({ text }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[60%] whitespace-pre-wrap rounded-xl bg-kuromi-bubble px-4 py-3 text-sm">{text}</div>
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
    <div className="flex items-start gap-1">
      <img
        src={isAnswer ? kuromiAnswer : kuromiThink}
        alt=""
        className={`h-14 w-14 shrink-0 object-contain ${isAnswer ? "" : "pixelated"}`}
      />

      {typing ? (
        <div className="mt-5 flex items-center gap-1.5 rounded-xl border-2 border-kuromi-periwinkle bg-kuromi-bubble px-4 py-3">
          <span className="dot h-2 w-2 bg-white/70" />
          <span className="dot h-2 w-2 bg-white/70" />
          <span className="dot h-2 w-2 bg-white/70" />
        </div>
      ) : (
        <div className="mt-5 min-w-0 max-w-[75%]">
          {kind === "nomatch" && <p className="mb-1 text-xs text-kuromi-periwinkle">Not found in your docs</p>}
          {kind === "error" && <p className="mb-1 text-xs text-red-300">Request failed</p>}

          <div className={`whitespace-pre-wrap rounded-xl px-4 py-3 text-sm ${bubbleStyle}`}>{msg.text}</div>

          {kind === "error" && (
            <button
              onClick={() => onRetry(msg.question)}
              className="mt-2 rounded-lg border border-red-300/60 px-3 py-1 text-sm hover:bg-red-400/10"
            >
              Retry
            </button>
          )}

          {isAnswer && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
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

export default function Messages({ messages, typing, onRetry }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="scrollbar-kuromi relative z-10 mx-auto flex h-full w-full max-w-3xl flex-col gap-6 overflow-y-auto px-6 pb-6 pt-24">
      {messages.map((m, i) =>
        m.role === "user" ? <UserBubble key={i} text={m.text} /> : <BotBubble key={i} msg={m} onRetry={onRetry} />
      )}
      {typing && <BotBubble typing />}
      <div ref={endRef} />
    </div>
  );
}