"use client";
import { Heart } from "lucide-react";
import { store, useStore } from "@/lib/client-store";
import { cn } from "@/lib/utils";

export function SaveButton({ id, className, withLabel }: { id: string; className?: string; withLabel?: boolean }) {
  const saved = useStore((s) => s.saved.includes(id));
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? "حذف از ذخیره‌ها" : "ذخیره"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        store.toggleSaved(id);
      }}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 transition active:scale-90",
        withLabel
          ? "h-10 rounded-xl border border-line bg-surface px-3.5 text-sm font-bold hover:border-accent/50"
          : "h-9 w-9 rounded-full bg-white/90 text-navy shadow-sm backdrop-blur hover:bg-white",
        className,
      )}
    >
      <Heart className={cn("h-[18px] w-[18px] transition", saved ? "fill-accent text-accent" : "")} />
      {withLabel && (saved ? "ذخیره شد" : "ذخیره")}
    </button>
  );
}
