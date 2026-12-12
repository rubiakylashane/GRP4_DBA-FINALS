import { XIcon } from "./Icons.jsx";

const BASELINE = [
  ["Chat model", "llama3.1:8b"],
  ["Embedding model", "nomic-embed-text"],
  ["Chunking", "1,000 chars / 150 overlap"],
  ["Retrieval", "Top-k 4, cosine"],
  ["Context", "NUM_CTX 8192"],
  ["Temperature", "0.2"],
  ["Agent", "MAX_STEPS 5, prompt unchanged"],
];

// Read-only: the final exam requires every group to run the same baseline.
export default function SettingsPanel({ open, onClose }) {
  return (
    <aside
      className={`relative shrink-0 overflow-hidden bg-kuromi-side transition-[width] duration-300 ${open ? "w-[300px]" : "w-0"}`}
    >
      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-kuromi-pink to-kuromi-periwinkle" />
      <div className="h-full w-[300px] pl-1">
        <div className="flex items-center justify-between border-b border-white/10 px-5 pt-5">
          <h2 className="-mb-px border-b-2 border-kuromi-pink pb-3 text-sm uppercase tracking-widest text-kuromi-pink">
            Exam baseline
          </h2>
          <button onClick={onClose} aria-label="Close settings" className="mb-3 hover:text-kuromi-pink">
            <XIcon className="h-5 w-5" />
          </button>
        </div>
        <dl className="space-y-4 px-5 py-6">
          {BASELINE.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-white/50">{k}</dt>
              <dd className="text-base">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="px-5 text-sm text-white/50">Locked for COMP 018 so no group gains an advantage from tuning.</p>
      </div>
    </aside>
  );
}
