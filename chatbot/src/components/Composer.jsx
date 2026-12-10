import { useRef, useState } from "react";
import { PlusIcon, ArrowIcon } from "./Icons.jsx";
import { ACCEPT } from "../lib/readFile.js";

export default function Composer({ onSend, onUpload, disabled }) {
  const [value, setValue] = useState("");
  const fileRef = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-3xl bg-gradient-to-r from-kuromi-pink to-kuromi-periwinkle p-[3px] shadow-[0_0_18px_rgba(244,166,200,0.25)]"
    >
      <div className="flex items-center gap-3 rounded-[21px] bg-kuromi-side px-5 py-4">
        <input
          ref={fileRef}
          type="file"
          multiple
          accept={ACCEPT}
          className="hidden"
          onChange={(e) => {
            onUpload(Array.from(e.target.files || []));
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          aria-label="Upload knowledge file"
          title="Upload knowledge file"
          className="hover:text-kuromi-lilac"
        >
          <PlusIcon className="h-7 w-7" />
        </button>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Hi! I'm Kuromi, ask me anything!"
          className="flex-1 bg-transparent text-lg placeholder:text-white/60 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send"
          disabled={disabled}
          className="hover:text-kuromi-lilac disabled:opacity-40"
        >
          <ArrowIcon className="h-7 w-7" />
        </button>
      </div>
    </form>
  );
}