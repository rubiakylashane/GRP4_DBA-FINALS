import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Messages from "./components/Messages.jsx";
import Composer from "./components/Composer.jsx";
import KnowledgeBar from "./components/KnowledgeBar.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import Decorations from "./components/Decorations.jsx";
import useLocalStorage from "./lib/useLocalStorage.js";
import { askKuromi, DEFAULT_SETTINGS } from "./lib/api.js";
import { isSupported, readFileText } from "./lib/readFile.js";
import skull from "./assets/KUROMI_SKULL.png";
import settingsIcon from "./assets/SETTINGS_ICON.svg";
import { PanelIcon } from "./components/Icons.jsx";

const initialChats = [
  { id: 1, title: "Hello Kitty vs Kuromi", messages: [] },
  { id: 2, title: "What is DBA?", messages: [] },
  { id: 3, title: "Sir Kenneth VS Sir Estrella", messages: [] },
];

const freshChat = () => ({ id: Date.now(), title: "New Chat", messages: [] });

export default function App() {
  const [chats, setChats] = useLocalStorage("kuromi.chats", initialChats);
  const [activeId, setActiveId] = useLocalStorage("kuromi.active", 1);
  const [files, setFiles] = useLocalStorage("kuromi.files", []);
  const [settings, setSettings] = useLocalStorage("kuromi.settings", DEFAULT_SETTINGS);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useLocalStorage("kuromi.settingsOpen", true);
  const [typingId, setTypingId] = useState(null);
  const [toast, setToast] = useState("");

  const active = chats.find((c) => c.id === activeId) ?? chats[0];

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const updateChat = (id, fn) => setChats((cs) => cs.map((c) => (c.id === id ? fn(c) : c)));
  const addMsg = (id, msg) => updateChat(id, (c) => ({ ...c, messages: [...c.messages, msg] }));

  /* ---------- chat list ---------- */
  const newChat = () => {
    const c = freshChat();
    setChats((cs) => [c, ...cs]);
    setActiveId(c.id);
  };

  const deleteChat = (id) => {
    const remaining = chats.filter((c) => c.id !== id);
    if (remaining.length === 0) {
      const c = freshChat();
      setChats([c]);
      setActiveId(c.id);
    } else {
      setChats(remaining);
      if (id === active.id) setActiveId(remaining[0].id);
    }
  };

  const clearAll = () => {
    const c = freshChat();
    setChats([c]);
    setActiveId(c.id);
    setTypingId(null);
  };

  const renameChat = (id, title) => updateChat(id, (c) => ({ ...c, title }));

  /* ---------- asking ---------- */
  const ask = async (chatId, question) => {
    setTypingId(chatId);
    try {
      const res = await askKuromi({ question, files, settings });
      addMsg(chatId, { role: "bot", ...res });
    } catch {
      addMsg(chatId, {
        role: "bot",
        kind: "error",
        question,
        text: "Something went wrong while getting an answer. Please try again.",
      });
    } finally {
      setTypingId(null);
    }
  };

  const send = (text) => {
    const id = active.id;
    updateChat(id, (c) => ({
      ...c,
      title: c.messages.length === 0 && c.title === "New Chat" ? text : c.title,
      messages: [...c.messages, { role: "user", text }],
    }));
    ask(id, text);
  };

  const retry = (question) => {
    const id = active.id;
    updateChat(id, (c) => ({
      ...c,
      messages: c.messages.filter((m) => !(m.kind === "error" && m.question === question)),
    }));
    ask(id, question);
  };

  /* ---------- knowledge files ---------- */
  const upload = async (list) => {
    for (const f of list) {
      if (!isSupported(f.name)) {
        notify(`${f.name}: only .pdf, .txt, .md, .csv and .json files are supported.`);
        continue;
      }
      try {
        const text = (await readFileText(f)).trim();
        if (!text) {
          notify(`${f.name}: no readable text found (scanned PDFs need OCR).`);
          continue;
        }
        setFiles((fs) => [
          ...fs,
          { id: `${Date.now()}-${Math.random()}`, name: f.name, size: f.size, text, active: true },
        ]);
      } catch {
        notify(`${f.name}: couldn't read this file.`);
      }
    }
  };
  const toggleFile = (id) => setFiles((fs) => fs.map((f) => (f.id === id ? { ...f, active: !f.active } : f)));
  const removeFile = (id) => setFiles((fs) => fs.filter((f) => f.id !== id));

  return (
    <div className="flex h-full overflow-hidden">
      <Sidebar
        chats={chats}
        activeId={active.id}
        onSelect={setActiveId}
        onNew={newChat}
        onDelete={deleteChat}
        onRename={renameChat}
        onClearAll={clearAll}
        onToggle={() => setSidebarOpen(false)}
        open={sidebarOpen}
      />

      <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-kuromi-bg">
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            className="absolute left-4 top-4 z-20 hover:text-kuromi-lilac"
          >
            <PanelIcon className="h-6 w-6" />
          </button>
        )}

        <button onClick={() => setSettingsOpen((o) => !o)} aria-label="Toggle settings" className="absolute right-6 top-5 z-20">
          <img src={settingsIcon} alt="" className="h-10 w-10" />
        </button>

        {/* faded skull watermark */}
        <img
          src={skull}
          alt=""
          className="pixelated pointer-events-none absolute left-1/2 top-[52%] z-0 w-[34vw] max-w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
        />

        <div className="relative z-10 min-h-0 flex-1">
          <Messages messages={active.messages} typing={typingId === active.id} onRetry={retry} />
        </div>

        <Decorations />

        <div className="relative z-20 mx-auto w-full max-w-3xl shrink-0 px-4 pb-10 pt-3">
          <KnowledgeBar files={files} onToggle={toggleFile} onRemove={removeFile} />
          <Composer onSend={send} onUpload={upload} disabled={typingId !== null} />
        </div>

        {toast && (
          <div className="absolute left-1/2 top-5 z-40 -translate-x-1/2 rounded-lg border border-kuromi-pink bg-kuromi-bubble px-4 py-2 text-sm">
            {toast}
          </div>
        )}
      </main>

      <SettingsPanel
        settings={settings}
        onChange={setSettings}
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}