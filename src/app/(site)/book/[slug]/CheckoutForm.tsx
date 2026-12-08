"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, Lock, MapPin, ShieldCheck, Users } from "lucide-react";
import type { Product } from "@/lib/types";
import { store, useStore } from "@/lib/client-store";
import { faDate, toEnDigits, toFa } from "@/lib/utils";
import { Field, Input, Textarea } from "@/components/forms/Field";
import { Steps } from "@/components/site/Steps";

export function CheckoutForm({ p, sp }: { p: Product; sp: Record<string, string | undefined> }) {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const option = p.options.find((o) => o.id === sp.option) ?? p.options[0];
  const qty = Math.max(1, Number(sp.qty) || 1);
  const total = option.price * qty;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const unit = p.type === "car" ? "روز" : p.type === "hotel" ? "شب" : "نفر";
  const next = `/book/${p.slug}?${new URLSearchParams(sp as Record<string, string>)}`;

  if (!user) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-[28px] border border-line bg-surface p-8 text-center shadow-card">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand"><Lock className="h-6 w-6" /></span>
        <h1 className="mt-4 text-xl font-black">برای ادامه رزرو وارد شوید</h1>
        <p className="mt-2 text-sm leading-7 text-muted">برای پیگیری سفارش و دریافت واچر، ورود یا ثبت‌نام لازم است. کمتر از یک دقیقه طول می‌کشد.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Link href={`/login?next=${encodeURIComponent(next)}`} className="h-12 rounded-2xl bg-brand text-sm font-bold leading-[48px] text-white">ورود</Link>
          <Link href={`/register?next=${encodeURIComponent(next)}`} className="h-12 rounded-2xl border border-line text-sm font-bold leading-[48px]">ثبت‌نام</Link>
        </div>
      </div>
    );
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = toEnDigits(String(f.get("phone") ?? "").trim());
    const errs: Record<string, string> = {};
    if (name.length < 3) errs.name = "نام و نام خانوادگی را کامل وارد کنید.";
    if (!/^09\d{9}$/.test(phone)) errs.phone = "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۱۲۳۴۵۶۷).";
    if (!f.get("rules")) errs.rules = "پذیرش قوانین الزامی است.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    const code = `BI-${Math.floor(10000 + Math.random() * 89999)}`;
    store.addOrder({
      code,
      productId: p.id,
      productTitle: p.title,
      productType: p.type,
      productImage: p.images[0],
      optionTitle: option.title + (sp.departure ? ` — حرکت ${sp.departure}` : ""),
      unitPrice: option.price,
      quantity: qty,
      total,
      date: sp.date ?? new Date().toISOString(),
      endDate: sp.end,
      pickup: sp.pickup,
      customer: { name, phone, email: String(f.get("email") ?? ""), notes: String(f.get("notes") ?? ""), travelers: String(f.get("travelers") ?? "") },
      status: "pending_payment",
      createdAt: new Date().toISOString(),
      userPhone: user.phone,
    });
    router.push(`/orders/${code}`);
  };

  return (
    <div className="mt-6">
      <Steps current={1} />
      <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-6 grid-cols-1 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="rounded-[28px] border border-line bg-surface p-5 md:p-7">
            <h1 className="text-lg font-black">اطلاعات رزرو کننده</h1>
            <p className="mt-1 text-sm text-muted">واچر و اطلاعات سفر به این شماره ارسال می‌شود.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Field label="نام و نام خانوادگی" error={errors.name}><Input name="name" defaultValue={user.name} aria-invalid={!!errors.name} autoComplete="name" /></Field>
              <Field label="شماره موبایل (واتساپ)" error={errors.phone}><Input name="phone" defaultValue={user.phone} inputMode="tel" dir="ltr" className="text-right" aria-invalid={!!errors.phone} autoComplete="tel" /></Field>
              <Field label="ایمیل (اختیاری)" className="md:col-span-2"><Input name="email" type="email" defaultValue={user.email} dir="ltr" className="text-right" autoComplete="email" /></Field>
              {(p.type === "tour" || p.type === "activity") && (
                <Field label="نام مسافران (مطابق پاسپورت)" hint="هر نفر در یک خط؛ به انگلیسی" className="md:col-span-2"><Textarea name="travelers" rows={3} dir="ltr" placeholder="ALI REZAEI&#10;SARA MOHAMMADI" /></Field>
              )}
              <Field label="توضیحات (اختیاری)" className="md:col-span-2"><Textarea name="notes" rows={2} placeholder={p.type === "car" ? "مثلاً شماره پرواز یا آدرس هتل" : "درخواست خاص، نام هتل محل اقامت…"} /></Field>
            </div>
          </section>
          <label className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-sm">
            <input type="checkbox" name="rules" className="mt-1 h-4 w-4 accent-[var(--brand)]" />
            <span>
              <Link href="/rules" target="_blank" className="font-bold text-brand">قوانین و شرایط استرداد</Link> را مطالعه کرده و می‌پذیرم.
              {errors.rules && <span className="block text-xs font-semibold text-danger">{errors.rules}</span>}
            </span>
          </label>
        </div>

        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-card">
            <div className="flex gap-3 border-b border-line p-4">
              <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl"><Image src={p.images[0]} alt="" fill sizes="96px" className="object-cover" /></div>
              <div className="min-w-0">
                <p className="line-clamp-2 text-sm font-extrabold leading-6">{p.title}</p>
                <p className="mt-1 text-xs text-muted">{option.title}</p>
              </div>
            </div>
            <dl className="space-y-3 p-5 text-sm">
              {sp.departure && <Row icon={<CalendarDays className="h-4 w-4" />} k="تاریخ حرکت" v={sp.departure} />}
              {sp.date && <Row icon={<CalendarDays className="h-4 w-4" />} k={p.type === "car" ? "تحویل" : p.type === "hotel" ? "ورود" : "تاریخ"} v={faDate(sp.date, { weekday: "long", day: "numeric", month: "long" })} />}
              {sp.end && <Row icon={<CalendarDays className="h-4 w-4" />} k={p.type === "car" ? "بازگشت" : "خروج"} v={faDate(sp.end, { weekday: "long", day: "numeric", month: "long" })} />}
              {sp.pickup && <Row icon={<MapPin className="h-4 w-4" />} k="محل تحویل" v={sp.pickup} />}
              <Row icon={<Users className="h-4 w-4" />} k="تعداد" v={`${toFa(qty)} ${unit} × ${toFa(option.price)}`} />
              <div className="flex items-center justify-between border-t border-dashed border-line pt-4">
                <dt className="font-bold">مبلغ قابل پرداخت</dt>
                <dd className="text-xl font-black text-brand">{toFa(total)} <span className="text-xs font-normal text-muted">تومان</span></dd>
              </div>
              {p.type === "tour" && <p className="rounded-xl bg-gold/10 p-3 text-xs leading-6">برای تورها پرداخت ۵۰٪ مبلغ ({toFa(total / 2)} تومان) جهت قطعی شدن رزرو کافی است.</p>}
            </dl>
            <div className="p-5 pt-0">
              <button disabled={loading} className="h-14 w-full rounded-2xl bg-accent text-[15px] font-black text-white shadow-lg shadow-accent/25 transition hover:brightness-95 disabled:opacity-60">
                {loading ? "در حال ثبت…" : "ثبت سفارش و پرداخت"}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted"><ShieldCheck className="h-4 w-4 text-success" />پرداخت امن به صورت کارت به کارت</p>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Row({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="flex items-center gap-1.5 text-muted">{icon}{k}</dt>
      <dd className="text-left font-semibold">{v}</dd>
    </div>
  );
}
