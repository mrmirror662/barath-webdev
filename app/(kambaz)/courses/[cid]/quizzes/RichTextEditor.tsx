"use client";
import { useEffect, useRef } from "react";

const TOOLS = [
  { cmd: "bold", label: "B", className: "font-bold" },
  { cmd: "italic", label: "I", className: "italic" },
  { cmd: "underline", label: "U", className: "underline" },
  { cmd: "insertUnorderedList", label: "• List", className: "" },
  { cmd: "insertOrderedList", label: "1. List", className: "" },
];

export default function RichTextEditor({
  value,
  onChange,
  id,
}: {
  value: string;
  onChange: (html: string) => void;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== (value ?? "")) {
      ref.current.innerHTML = value ?? "";
    }
  }, [value]);
  const exec = (cmd: string) => {
    document.execCommand(cmd);
    onChange(ref.current?.innerHTML ?? "");
  };
  return (
    <div className="wd-rich-text rounded border border-neutral-300">
      <div className="flex gap-1 border-b border-neutral-300 bg-neutral-50 p-1">
        {TOOLS.map((tool) => (
          <button key={tool.cmd} type="button" title={tool.cmd}
            className={`rounded px-2 py-0.5 text-sm hover:bg-neutral-200 ${tool.className}`}
            onMouseDown={(e) => { e.preventDefault(); exec(tool.cmd); }}>
            {tool.label}
          </button>
        ))}
      </div>
      <div
        id={id}
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        className="min-h-[100px] p-2 outline-none [&_ol]:list-decimal [&_ol]:ps-6 [&_ul]:list-disc [&_ul]:ps-6"
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
      />
    </div>
  );
}
