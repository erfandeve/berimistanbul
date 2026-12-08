"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CalendarCheck, Minus, Plus, ShieldCheck, Zap } from "lucide-react";
import type { Product } from "@/lib/types";
import { typeMeta } from "@/lib/catalog";
import { cn, toFa } from "@/lib/utils";
import { DayPicker } from "./DayPicker";
import { SaveButton } from "./SaveButton";

const pickups = ["فرودگاه استانبول (IST)", "فرودگاه صبیحه (SAW)", "درب هتل (اروپایی)", "درب هتل (آسیایی)"];

function daysBetween(a: string, b: string) {
  return Math.max(0, Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000));
}

export function BookingWidget({ p }: { p: Product }) {
  const router = useRouter();
  const [optionId, setOptionId] = useState(p.options[0]?.id);
  const [date, setDate] = useState<string>();
  const [endDate, setEndDate] = useState<string>();
  const [qty, setQty] = useState(p.type === "tour" ? 2 : 1);
  const [pickup, setPickup] = useState(pickups[0]);
  const [departure, setDeparture] = useState(p.tour?.departures[0]);
  const [error, setError] = useState("");

  const ranged = p.type === "car" || p.type === "hotel";
  const option = p.options.find((o) => o.id === optionId) ?? p.options[0];
  const units = ranged ? (date && endDate ? daysBetween(date, endDate) : 0) : qty;
  const total = option.price * (ranged ? Math.max(units, 1) * (p.type === "hotel" ? 1 : 1) : units);

  const unitLabel = p.type === "car" ? "روز" : p.type === "hotel" ? "شب" : "نفر";

  const submit = () => {
    if (p.type === "tour" ? !departure : !date) return setError("لطفاً تاریخ را انتخاب کنید.");
    if (ranged && !endDate) return setError(p.type === "car" ? "تاریخ تحویل خودرو را انتخاب کنید." : "تاریخ خروج از هتل را انتخاب کنید.");
    setError("");
    const params = new URLSearchParams({ option: option.id, qty: String(ranged ? units : qty) });
    if (date) params.set("date", date);
    if (endDate) params.set("end", endDate);
    if (p.type === "car") params.set("pickup", pickup);
    if (p.type === "tour" && departure) params.set("departure", departure);
    router.push(`/book/${p.slug}?${params}`);
  };

  return (
    <div className="rounded-[28px] border border-line bg-surface p-5 shadow-card md:p-6">
      <div className="flex items-end justify-between">
        <div>
          <span className="text-xs text-muted">قیمت {typeMeta[p.type].unit} از</span>
          <div className="flex items-baseline gap-1.5">
            <b className="text-2xl font-black text-brand">{toFa(option.price)}</b>
            <span className="text-sm text-muted">تومان</span>
          </div>
          {p.oldPrice && option.id === p.options[0].id && <del className="text-xs text-muted">{toFa(p.oldPrice)} تومان</del>}
        </div>
        <SaveButton id={p.id} withLabel />
      </div>

      {p.options.length > 1 && (
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-bold">{p.type === "tour" ? "انتخاب هتل" : p.type === "hotel" ? "نوع اتاق" : "نوع بلیط / سرویس"}</legend>
          <div className="space-y-2">
            {p.options.map((o) => (
              <label key={o.id} className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 text-sm transition", optionId === o.id ? "border-brand bg-brand-soft/60" : "border-line hover:border-brand/40")}>
                <span className="flex items-center gap-2.5">
                  <input type="radio" name="option" className="accent-[var(--brand)]" checked={optionId === o.id} onChange={() => setOptionId(o.id)} />
                  <span className="font-semibold">{o.title}</span>
                </span>
                <b className="shrink-0">{toFa(o.price)}</b>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-5 space-y-4">
        {p.type === "tour" && p.tour ? (
          <div>
            <p className="mb-2 text-sm font-bold">تاریخ حرکت</p>
            <div className="flex flex-wrap gap-2">
              {p.tour.departures.map((d) => (
                <button type="button" key={d} onClick={() => setDeparture(d)} className={cn("rounded-xl border px-3.5 py-2 text-sm font-bold transition", departure === d ? "border-brand bg-brand text-white" : "border-line hover:border-brand/50")}>{d}</button>
              ))}
            </div>
          </div>
        ) : (
          <DayPicker label={p.type === "car" ? "تاریخ تحویل گرفتن خودرو" : p.type === "hotel" ? "تاریخ ورود" : "تاریخ استفاده"} value={date} onChange={(v) => { setDate(v); if (endDate && endDate <= v) setEndDate(undefined); }} />
        )}
        {ranged && date && (
          <DayPicker label={p.type === "car" ? "تاریخ بازگرداندن خودرو" : "تاریخ خروج"} value={endDate} onChange={setEndDate} minDate={date} />
        )}
        {p.type === "car" && (
          <label className="block">
            <span className="mb-2 block text-sm font-bold">محل تحویل</span>
            <select value={pickup} onChange={(e) => setPickup(e.target.value)} className="h-12 w-full rounded-2xl border border-line bg-surface px-3 text-sm outline-none focus:border-brand">
              {pickups.map((x) => <option key={x}>{x}</option>)}
            </select>
          </label>
        )}
        {!ranged && (
          <div className="flex items-center justify-between rounded-2xl bg-surface-2 p-3">
            <span className="text-sm font-bold">تعداد {p.type === "tour" ? "مسافر" : "نفرات"}</span>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="افزایش" onClick={() => setQty((q) => Math.min(20, q + 1))} className="grid h-9 w-9 place-items-center rounded-xl bg-surface shadow-sm hover:text-brand"><Plus className="h-4 w-4" /></button>
              <b className="w-6 text-center text-lg">{toFa(qty)}</b>
              <button type="button" aria-label="کاهش" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-9 w-9 place-items-center rounded-xl bg-surface shadow-sm hover:text-brand"><Minus className="h-4 w-4" /></button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-dashed border-line pt-4">
        <span className="text-sm text-muted">
          جمع کل {units > 0 && <>({toFa(units)} {unitLabel})</>}
        </span>
        <b className="text-xl font-black">{toFa(units > 0 ? total : option.price)} <span className="text-sm font-normal text-muted">تومان</span></b>
      </div>
      {error && <p className="mt-3 rounded-xl bg-danger/10 px-3 py-2 text-sm font-semibold text-danger" role="alert">{error}</p>}
      <button onClick={submit} className="mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-accent text-[15px] font-black text-white shadow-lg shadow-accent/25 transition hover:brightness-95 active:scale-[0.99]">
        <CalendarCheck className="h-5 w-5" />
        {p.type === "tour" ? "رزرو تور" : p.type === "car" ? "رزرو خودرو" : p.type === "hotel" ? "رزرو اتاق" : "خرید بلیط"}
      </button>
      <ul className="mt-4 space-y-2 text-xs text-muted">
        <li className="flex items-center gap-2"><Zap className="h-4 w-4 text-gold" />تأیید سریع پس از پرداخت کارت به کارت</li>
        <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-success" />لغو رایگان تا ۴۸ ساعت قبل</li>
      </ul>
    </div>
  );
}
