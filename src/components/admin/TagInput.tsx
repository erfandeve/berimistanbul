"use client";
import { useState } from "react";
import { X } from "lucide-react";

export function TagInput({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [text, setText] = useState("");
  const add = () => {
    const t = text.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setText("");
  };
  return (
    <div className="flex min-h-12 flex-wrap items-center gap-1.5 rounded-2xl border border-line bg-surface p-2 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/10">
      {value.map((t) => (
        <span key={t} className="inline-flex items-center gap-1 rounded-lg bg-brand-soft px-2.5 py-1 text-xs font-bold text-brand-strong">
          {t}
          <button type="button" onClick={() => onChange(value.filter((x) => x !== t))} aria-label={`حذف ${t}`}><X className="h-3.5 w-3.5" /></button>
        </span>
      ))}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } else if (e.key === "Backspace" && !text && value.length) onChange(value.slice(0, -1)); }}
        onBlur={add}
        placeholder={value.length ? "" : placeholder ?? "بنویسید و Enter بزنید"}
        className="min-w-[140px] flex-1 bg-transparent px-1.5 text-sm outline-none"
      />
    </div>
  );
}
