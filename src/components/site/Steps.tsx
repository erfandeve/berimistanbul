import { Check } from "lucide-react";
import { cn, toFa } from "@/lib/utils";

const steps = ["انتخاب", "اطلاعات مسافر", "پرداخت کارت به کارت", "دریافت واچر"];

export function Steps({ current }: { current: number }) {
  return (
    <ol className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-line bg-surface p-3 no-scrollbar">
      {steps.map((s, i) => (
        <li key={s} className="flex shrink-0 items-center gap-2">
          <span className={cn("grid h-7 w-7 place-items-center rounded-full text-xs font-black", i < current ? "bg-success text-white" : i === current ? "bg-brand text-white" : "bg-surface-2 text-muted")}>
            {i < current ? <Check className="h-4 w-4" /> : toFa(i + 1)}
          </span>
          <span className={cn("text-sm font-bold", i === current ? "text-fg" : "text-muted")}>{s}</span>
          {i < steps.length - 1 && <span className="mx-1 h-px w-6 bg-line md:w-12" />}
        </li>
      ))}
    </ol>
  );
}
