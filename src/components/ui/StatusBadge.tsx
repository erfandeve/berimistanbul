import type { OrderStatus } from "@/lib/types";
import { orderStatusMeta } from "@/lib/catalog";
import { cn } from "@/lib/utils";

const tones = {
  amber: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  blue: "bg-sky-500/12 text-sky-600 dark:text-sky-400",
  green: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  slate: "bg-slate-500/12 text-slate-600 dark:text-slate-300",
  red: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
};

export function StatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  const m = orderStatusMeta[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold", tones[m.tone], className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {m.label}
    </span>
  );
}
