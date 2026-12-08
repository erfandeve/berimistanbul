"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown } from "lucide-react";

const options = [
  ["popular", "محبوب‌ترین"],
  ["cheap", "ارزان‌ترین"],
  ["expensive", "گران‌ترین"],
  ["rating", "بیشترین امتیاز"],
  ["new", "جدیدترین"],
];

export function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  return (
    <label className="relative inline-flex items-center">
      <ArrowUpDown className="pointer-events-none absolute right-3 h-4 w-4 text-muted" />
      <span className="sr-only">مرتب‌سازی</span>
      <select
        value={sp.get("sort") ?? "popular"}
        onChange={(e) => {
          const p = new URLSearchParams(sp);
          p.set("sort", e.target.value);
          router.push(`${pathname}?${p}`, { scroll: false });
        }}
        className="h-10 appearance-none rounded-xl border border-line bg-surface pr-9 pl-8 text-sm font-semibold outline-none focus:border-brand"
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>{l}</option>
        ))}
      </select>
    </label>
  );
}
