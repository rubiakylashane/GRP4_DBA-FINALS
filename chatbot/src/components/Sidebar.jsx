import { useState } from "react";
import kuromiIcon from "../assets/KUROMI_ICON.png";
import { PanelIcon, NewChatIcon, SearchIcon, TrashIcon, PencilIcon } from "./Icons.jsx";

export default function Sidebar({ chats, activeId, onSelect, onNew, onDelete, onRename, onClearAll, onToggle, open }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");

  const startEdit = (c) => {
    setEditingId(c.id);
    setDraft(c.title);
  };
  const commit = () => {
    const t = draft.trim();
    if (t) onRename(editingId, t);
    setEditingId(null);
  };

  return (
    <aside
      className={`relative shrink-0 overflow-hidden bg-kuromi-side transition-[width] duration-300 ${
        open ? "w-[260px]" : "w-0"
      }`}
    >
      {/* gradient divider on the right edge */}
      <div className="absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-kuromi-pink to-kuromi-periwinkle" />

      <div className="flex h-full w-[260px] flex-col pr-1">
        <div className="flex items-center justify-between px-3 pt-2">
          <div className="flex items-center gap-2">
            <img src={kuromiIcon} alt="Kuromi" className="pixelated h-12 w-12 object-contain" />
            <h1 className="text-3xl font-semibold tracking-wide">Kuromi</h1>
          </div>
          <button onClick={onToggle} aria-label="Close sidebar" className="p-1 hover:text-kuromi-lilac">
            <PanelIcon className="h-6 w-6" />
          </button>
        </div>

        <button onClick={onNew} className="mx-5 mt-8 flex items-center gap-3 text-xl hover:text-kuromi-lilac">
          <NewChatIcon className="h-7 w-7" />
          New Chat
        </button>

        <div className="mt-10 flex items-center justify-between px-6">
          <span className="text-lg">History</span>
          <button aria-label="Search history" className="hover:text-kuromi-lilac">
            <SearchIcon className="h-5 w-5" />
          </button>
        </div>

        <ul className="scrollbar-kuromi mt-4 flex-1 space-y-1 overflow-y-auto px-4 pb-4">
          {chats.map((c) => (
            <li key={c.id} className="group relative">
              {editingId === c.id ? (
                <input
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={commit}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commit();
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  className="w-full rounded-lg border border-kuromi-pink bg-kuromi-bg px-3 py-2 text-lg focus:outline-none"
                />
              ) : (
                <>
                  <button
                    onClick={() => onSelect(c.id)}
                    onDoubleClick={() => startEdit(c)}
                    title={c.title}
                    className={`w-full truncate rounded-lg py-2 pl-3 pr-16 text-left text-lg transition-colors ${
                      c.id === activeId ? "bg-kuromi-active" : "hover:bg-white/5"
                    }`}
                  >
                    {c.title}
                  </button>
                  <div className="absolute right-2 top-1/2 flex -translate-y-1/2 gap-1 opacity-0 transition focus-within:opacity-100 group-hover:opacity-100">
                    <button
                      onClick={() => startEdit(c)}
                      aria-label={`Rename ${c.title}`}
                      className="rounded p-1 text-white/70 hover:text-kuromi-pink"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => onDelete(c.id)}
                      aria-label={`Delete ${c.title}`}
                      className="rounded p-1 text-white/70 hover:text-kuromi-pink"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

        <button
          onClick={() => {
            if (window.confirm("Clear all chat history?")) onClearAll();
          }}
          className="mx-4 mb-4 flex items-center justify-center gap-2 rounded-lg border border-white/15 py-2 text-base text-white/80 transition hover:border-kuromi-pink hover:text-kuromi-pink"
        >
          <TrashIcon className="h-4 w-4" />
          Clear history
        </button>
      </div>
    </aside>
  );
}