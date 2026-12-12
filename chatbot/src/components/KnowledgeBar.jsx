import { FileIcon, XIcon } from "./Icons.jsx";
import useLocalStorage from "../lib/useLocalStorage.js";

const ChevronIcon = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`h-4 w-4 transition-transform ${open ? "" : "-rotate-90"}`}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// Every indexed file is searched on every question (exam baseline), so chips have no on/off switch.
// The "Knowledge:" label hides or shows the chip list; the choice is remembered after a refresh.
export default function KnowledgeBar({ files, onRemove }) {
  const [open, setOpen] = useLocalStorage("kuromi.knowledgeOpen", true);

  if (files.length === 0) {
    return <p className="mb-2 px-2 text-sm text-white/50">No knowledge file yet — press + to upload one.</p>;
  }
  return (
    <div className="mb-3 flex max-h-24 flex-wrap items-center gap-2 overflow-y-auto px-1">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Hide knowledge files" : "Show knowledge files"}
        title={open ? "Hide files" : "Show files"}
        className="flex items-center gap-1 text-sm text-white/60 hover:text-kuromi-pink"
      >
        <ChevronIcon open={open} />
        <span>Knowledge:</span>
        {!open && (
          <span className="text-white/40">
            {files.length} file{files.length === 1 ? "" : "s"} hidden
          </span>
        )}
      </button>
      {open &&
        files.map((f) => (
          <span
            key={f.id}
            className="flex items-center gap-1 rounded-full border border-kuromi-pink bg-kuromi-active/30 px-3 py-1 text-sm"
          >
            <span className="flex items-center gap-1.5" title="Indexed: searched on every question">
              <span className="h-2 w-2 rounded-full bg-kuromi-pink" />
              <FileIcon className="h-4 w-4" />
              <span className="max-w-[160px] truncate">{f.name}</span>
            </span>
            <button onClick={() => onRemove(f.id)} aria-label={`Remove ${f.name}`} className="hover:text-kuromi-pink">
              <XIcon className="h-4 w-4" />
            </button>
          </span>
        ))}
    </div>
  );
}