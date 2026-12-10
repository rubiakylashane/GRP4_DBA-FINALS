import { MODELS } from "../lib/api.js";
import { XIcon } from "./Icons.jsx";

export default function SettingsPanel({ settings, onChange, open, onClose }) {
  const set = (k, v) => onChange({ ...settings, [k]: v });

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
              value={settings.model}
              onChange={(e) => set("model", e.target.value)}
              className="mt-2 w-full rounded-lg border border-white/20 bg-kuromi-bg px-3 py-2 text-base focus:border-kuromi-pink focus:outline-none"
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="flex items-center justify-between text-lg">
              <span>Top-K Chunks</span>
              <span>{settings.topK}</span>
            </span>
            <input
              type="range"
              min="1"
              max="10"
              value={settings.topK}
              onChange={(e) => set("topK", Number(e.target.value))}
              className="mt-3 w-full accent-kuromi-pink"
            />
          </label>

          <div>
            <p className="text-lg">Strict Grounding</p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-base">{settings.strict ? "ON" : "OFF"}</span>
              <button
                role="switch"
                aria-checked={settings.strict}
                aria-label="Strict grounding"
                onClick={() => set("strict", !settings.strict)}
                className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                  settings.strict ? "bg-kuromi-active" : "bg-white/20"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                    settings.strict ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
            <p className="mt-2 text-sm text-white/50">Only answer from your files. If nothing matches, say so.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}