"use client";
import { useMemo } from "react";
import { cn } from "@/lib/utils";

const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("fa-IR-u-ca-persian", o).format(d);

export function isoDay(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Horizontal Jalali day strip — friendlier than a native (Gregorian) date input. */
export function DayPicker({ value, onChange, days = 60, startOffset = 1, minDate, label }: { value?: string; onChange: (v: string) => void; days?: number; startOffset?: number; minDate?: string; label?: string }) {
  const list = useMemo(() => {
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    return Array.from({ length: days }, (_, k) => {
      const d = new Date(base);
      d.setDate(base.getDate() + startOffset + k);
      return d;
    });
  }, [days, startOffset]);

  return (
    <div>
      {label && <p className="mb-2 text-sm font-bold">{label}</p>}
      <div className="no-scrollbar -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-1" role="listbox" aria-label={label ?? "انتخاب تاریخ"}>
        {list.map((d) => {
          const v = isoDay(d);
          const disabled = !!minDate && v <= minDate;
          const active = v === value;
          return (
            <button
              type="button"
              key={v}
              role="option"
              aria-selected={active}
              aria-label={fmt(d, { weekday: "long", day: "numeric", month: "long" })}
              disabled={disabled}
              onClick={() => onChange(v)}
              className={cn(
                "flex w-[62px] shrink-0 snap-start flex-col items-center rounded-2xl border py-2 transition disabled:opacity-30",
                active ? "border-brand bg-brand text-white shadow-md shadow-brand/30" : "border-line bg-surface hover:border-brand/50",
              )}
            >
              <span className={cn("text-[11px]", active ? "text-white/80" : "text-muted")}>{fmt(d, { weekday: "short" })}</span>
              <span className="text-lg font-black leading-7">{fmt(d, { day: "numeric" })}</span>
              <span className={cn("text-[10px]", active ? "text-white/80" : "text-muted")}>{fmt(d, { month: "short" })}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
