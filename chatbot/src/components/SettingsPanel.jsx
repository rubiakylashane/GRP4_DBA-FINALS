import { XIcon } from "./Icons.jsx";

// Exam baseline (COMP 018): these values are fixed in the backend, so the controls are shown but locked.
const LOCKED = { model: "llama3.1:8b", label: "Llama 3.1 (8B)", topK: 4 };

export default function SettingsPanel({ open, onClose }) {

  return (
    <aside
      className={`relative shrink-0 overflow-hidden bg-kuromi-side transition-[width] duration-300 ${
        open ? "w-[300px]" : "w-0"
      }`}
    >
      {/* gradient divider on the left edge */}
      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-kuromi-pink to-kuromi-periwinkle" />

      <div className="h-full w-[300px] pl-1">
        <div className="flex items-center justify-between border-b border-white/10 px-5 pt-5">
          <h2 className="-mb-px border-b-2 border-kuromi-pink pb-3 text-sm uppercase tracking-widest text-kuromi-pink">
            Settings
          </h2>
          <button onClick={onClose} aria-label="Close settings" className="mb-3 hover:text-kuromi-pink">
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-7 px-5 py-6">
          <label className="block">
            <span className="text-lg">Model Selection</span>
            <select
              value={LOCKED.model}
              disabled
              className="mt-2 w-full cursor-not-allowed rounded-lg border border-white/20 bg-kuromi-bg px-3 py-2 text-base opacity-60 focus:border-kuromi-pink focus:outline-none"
            >
              <option value={LOCKED.model}>{LOCKED.label}</option>
            </select>
          </label>

          <label className="block">
            <span className="flex items-center justify-between text-lg">
              <span>Top-K Chunks</span>
              <span>{LOCKED.topK}</span>
            </span>
            <input
              type="range"
              min="1"
              max="10"
              value={LOCKED.topK}
              disabled
              readOnly
              className="mt-3 w-full cursor-not-allowed accent-kuromi-pink opacity-60"
            />
          </label>

          <div>
            <p className="text-lg">Strict Grounding</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-base">ON</span>
              <button
                role="switch"
                aria-checked="true"
                aria-label="Strict grounding"
                disabled
                className="relative h-7 w-12 shrink-0 cursor-not-allowed rounded-full bg-kuromi-active opacity-60"
              >
                <span className="absolute left-6 top-1 h-5 w-5 rounded-full bg-white" />
              </button>
            </div>
            <p className="mt-2 text-sm text-white/50">Only answer from your files. If nothing matches, say so.</p>
          </div>

          <p className="text-sm text-white/40">Locked for COMP 018 so no group gains an advantage from tuning.</p>
        </div>
      </div>
    </aside>
  );
}