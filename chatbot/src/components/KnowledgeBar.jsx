import { FileIcon, XIcon } from "./Icons.jsx";

// Every indexed file is searched on every question (exam baseline), so chips have no on/off switch.
export default function KnowledgeBar({ files, onRemove }) {
  if (files.length === 0) {
    return <p className="mb-2 px-2 text-sm text-white/50">No knowledge file yet — press + to upload one.</p>;
  }
  return (
    <div className="mb-3 flex max-h-24 flex-wrap items-center gap-2 overflow-y-auto px-1">
      <span className="text-sm text-white/60">Knowledge:</span>
      {files.map((f) => (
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