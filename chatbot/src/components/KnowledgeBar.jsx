import { FileIcon, XIcon } from "./Icons.jsx";

export default function KnowledgeBar({ files, onToggle, onRemove }) {
  if (files.length === 0) {
    return <p className="mb-2 px-2 text-sm text-white/50">No knowledge file yet — press + to upload one.</p>;
  }
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 px-1">
      <span className="text-sm text-white/60">Knowledge:</span>
      {files.map((f) => (
        <span
          key={f.id}
          className={`flex items-center gap-1 rounded-full border px-3 py-1 text-sm transition ${
            f.active ? "border-kuromi-pink bg-kuromi-active/30" : "border-white/20 text-white/50"
          }`}
        >
          <button
            onClick={() => onToggle(f.id)}
            title={f.active ? "Active — click to turn off" : "Inactive — click to turn on"}
            className="flex items-center gap-1.5"
          >
            <span className={`h-2 w-2 rounded-full ${f.active ? "bg-kuromi-pink" : "bg-white/30"}`} />
            <FileIcon className="h-4 w-4" />
            <span className="max-w-[160px] truncate">{f.name}</span>
          </button>
          <button onClick={() => onRemove(f.id)} aria-label={`Remove ${f.name}`} className="hover:text-kuromi-pink">
            <XIcon className="h-4 w-4" />
          </button>
        </span>
      ))}
    </div>
  );
}