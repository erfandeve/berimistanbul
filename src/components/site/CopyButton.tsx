"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyButton({ text, label = "کپی", className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); } catch {}
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
      className={cn("inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition", done ? "bg-success/15 text-success" : "bg-white/15 text-current hover:bg-white/25", className)}
    >
      {done ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {done ? "کپی شد" : label}
    </button>
  );
}
