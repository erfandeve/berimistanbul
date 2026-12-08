"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

type T = { id: number; msg: string; tone: "ok" | "err" };
let push: (t: Omit<T, "id">) => void = () => {};

export function toast(msg: string, tone: "ok" | "err" = "ok") {
  push({ msg, tone });
}

export function Toaster() {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    push = (t) => {
      const id = Date.now() + Math.random();
      setItems((x) => [...x, { ...t, id }]);
      setTimeout(() => setItems((x) => x.filter((i) => i.id !== id)), 2800);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className="animate-fade-up pointer-events-auto flex items-center gap-2 rounded-2xl bg-navy px-4 py-3 text-sm font-bold text-white shadow-xl dark:bg-surface-2">
          {t.tone === "ok" ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : <XCircle className="h-5 w-5 text-rose-400" />}
          {t.msg}
        </div>
      ))}
    </div>
  );
}
