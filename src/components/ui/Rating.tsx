import { Star } from "lucide-react";
import { toFa } from "@/lib/utils";

export function Rating({ value, count, size = "sm" }: { value: number; count?: number; size?: "sm" | "md" }) {
  return (
    <span className={size === "md" ? "inline-flex items-center gap-1.5 text-sm" : "inline-flex items-center gap-1 text-xs"}>
      <Star className={size === "md" ? "h-4 w-4 fill-gold text-gold" : "h-3.5 w-3.5 fill-gold text-gold"} />
      <b className="font-bold text-fg">{toFa(value.toFixed(1))}</b>
      {count != null && <span className="text-muted">({toFa(count)} نظر)</span>}
    </span>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} از ۵`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={i <= Math.round(value) ? "h-4 w-4 fill-gold text-gold" : "h-4 w-4 text-line fill-line"} />
      ))}
    </span>
  );
}
