"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BedDouble, Car, Compass, Plane, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "activities", label: "تفریحات", icon: Compass, placeholder: "مثلاً کشتی بسفر، ایاصوفیه، بالون…" },
  { key: "tours", label: "تور", icon: Plane, placeholder: "تور استانبول، نوروز، کاپادوکیا…" },
  { key: "hotels", label: "هتل", icon: BedDouble, placeholder: "منطقه یا نام هتل: تکسیم، سلطان احمد…" },
  { key: "car-rental", label: "خودرو", icon: Car, placeholder: "مدل خودرو: کرولا، بی‌ام‌و…" },
] as const;

export function HeroSearch() {
  const router = useRouter();
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("activities");
  const [q, setQ] = useState("");
  const current = tabs.find((t) => t.key === tab)!;
  return (
    <div className="w-full max-w-2xl rounded-3xl bg-surface/95 p-2.5 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div role="tablist" className="no-scrollbar flex gap-1 overflow-x-auto p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition", tab === t.key ? "bg-brand text-white shadow" : "text-muted hover:bg-surface-2 hover:text-fg")}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>
      <form
        className="mt-1.5 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          router.push(q.trim() ? `/search?q=${encodeURIComponent(q)}&type=${tab}` : `/${tab}`);
        }}
      >
        <label className="relative flex-1">
          <span className="sr-only">جستجو</span>
          <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={current.placeholder} className="h-14 w-full rounded-2xl border border-line bg-surface-2 pr-12 pl-4 text-[15px] text-fg outline-none transition placeholder:text-muted focus:border-brand focus:bg-surface" />
        </label>
        <button className="h-14 shrink-0 rounded-2xl bg-accent px-6 text-[15px] font-black text-white transition hover:brightness-95 md:px-9">جستجو</button>
      </form>
    </div>
  );
}
