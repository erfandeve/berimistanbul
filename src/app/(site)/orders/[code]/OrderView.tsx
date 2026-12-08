"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock3, Download, FileImage, Hourglass, MessageCircle, Upload } from "lucide-react";
import type { BankCard } from "@/lib/types";
import { store, useStore } from "@/lib/client-store";
import { sampleOrders } from "@/lib/mock/content";
import { faDate, faDateTime, maskCard, toEnDigits, toFa } from "@/lib/utils";
import { Field, Input } from "@/components/forms/Field";
import { Steps } from "@/components/site/Steps";
import { CopyButton } from "@/components/site/CopyButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { site } from "@/lib/site";

export function OrderView({ code, cards }: { code: string; cards: BankCard[] }) {
  const stored = useStore((s) => s.orders.find((o) => o.code === code));
  const order = stored ?? sampleOrders.find((o) => o.code === code);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<string>();
  const [left, setLeft] = useState(0);

  useEffect(() => {
    if (!order || order.status !== "pending_payment") return;
    const deadline = new Date(order.createdAt).getTime() + 60 * 60 * 1000;
    const tick = () => setLeft(Math.max(0, deadline - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [order]);

  if (!order)
    return (
      <div className="mx-auto mt-16 max-w-md text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-gold" />
        <h1 className="mt-3 text-xl font-black">سفارش پیدا نشد</h1>
        <p className="mt-2 text-sm text-muted">کد پیگیری را بررسی کنید یا از بخش «سفارش‌های من» اقدام کنید.</p>
        <Link href="/account" className="mt-5 inline-block rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white">سفارش‌های من</Link>
      </div>
    );

  const payable = order.productType === "tour" ? order.total / 2 : order.total;
  const step = order.status === "pending_payment" ? 2 : order.status === "awaiting_review" ? 2 : 3;
  const mm = Math.floor(left / 60000), ss = Math.floor((left % 60000) / 1000);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const last4 = toEnDigits(String(f.get("last4") ?? ""));
    const ref = toEnDigits(String(f.get("ref") ?? ""));
    const errs: Record<string, string> = {};
    if (!/^\d{4}$/.test(last4)) errs.last4 = "۴ رقم آخر کارت مبدأ را وارد کنید.";
    if (!/^\d{4,20}$/.test(ref)) errs.ref = "شماره پیگیری معتبر نیست.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const patch = { status: "awaiting_review" as const, payment: { cardLast4: last4, refNumber: ref, paidAt: new Date().toISOString(), receipt } };
    if (stored) store.updateOrder(code, patch);
    else store.addOrder({ ...order, ...patch });
  };

  return (
    <div>
      <Steps current={step} />
      <div className="mt-6 grid gap-6 grid-cols-1 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {order.status === "pending_payment" && (
            <>
              <section className="rounded-[28px] border border-line bg-surface p-5 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="text-lg font-black">پرداخت کارت به کارت</h1>
                    <p className="mt-1 text-sm text-muted">مبلغ زیر را به یکی از کارت‌های زیر واریز کنید.</p>
                  </div>
                  {left > 0 && (
                    <span className="inline-flex items-center gap-2 rounded-xl bg-gold/15 px-3 py-2 text-sm font-bold text-[#a87700] dark:text-gold">
                      <Clock3 className="h-4 w-4" /> مهلت پرداخت: <span className="ltr tabular-nums">{toFa(String(mm).padStart(2, "0"))}:{toFa(String(ss).padStart(2, "0"))}</span>
                    </span>
                  )}
                </div>
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-surface-2 p-4">
                  <span className="text-sm font-bold">{order.productType === "tour" ? "پیش‌پرداخت (۵۰٪)" : "مبلغ قابل پرداخت"}</span>
                  <span className="flex items-center gap-2">
                    <b className="text-2xl font-black text-brand">{toFa(payable)}</b><span className="text-sm text-muted">تومان</span>
                    <CopyButton text={String(payable * 10)} label="کپی ریالی" className="bg-brand-soft text-brand-strong hover:bg-brand/15" />
                  </span>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {cards.map((c, i) => (
                    <div key={c.id} className="relative overflow-hidden rounded-3xl p-5 text-white shadow-lg" style={{ background: i % 2 ? "linear-gradient(135deg,#1e3a5f,#0b1f3a)" : "linear-gradient(135deg,#12a3ad,#075e67)" }}>
                      <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{c.bank}</span>
                        <span className="h-7 w-10 rounded-md bg-gradient-to-br from-yellow-200 to-yellow-500 opacity-90" />
                      </div>
                      <p className="ltr mt-6 text-center text-xl font-black tracking-[0.12em] tabular-nums md:text-[22px]">{maskCard(c.number)}</p>
                      <div className="mt-5 flex items-end justify-between">
                        <div>
                          <p className="text-[11px] text-white/70">به نام</p>
                          <p className="text-sm font-bold">{c.holder}</p>
                        </div>
                        <CopyButton text={c.number} label="کپی شماره کارت" />
                      </div>
                    </div>
                  ))}
                </div>
                <ul className="mt-5 space-y-1.5 text-xs leading-6 text-muted">
                  <li>• حتماً دقیقاً همان مبلغ را واریز کنید تا تأیید سریع‌تر انجام شود.</li>
                  <li>• پس از واریز، اطلاعات پرداخت را در فرم زیر ثبت کنید.</li>
                  <li>• در صورت پایان مهلت، ظرفیت رزرو شده آزاد می‌شود.</li>
                </ul>
              </section>

              <form onSubmit={submit} noValidate className="rounded-[28px] border border-line bg-surface p-5 md:p-7">
                <h2 className="text-lg font-black">ثبت اطلاعات واریز</h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <Field label="۴ رقم آخر کارت پرداخت کننده" error={errors.last4}><Input name="last4" inputMode="numeric" maxLength={4} dir="ltr" className="text-center tracking-[0.4em]" aria-invalid={!!errors.last4} /></Field>
                  <Field label="شماره پیگیری / مرجع" error={errors.ref}><Input name="ref" inputMode="numeric" dir="ltr" className="text-right" aria-invalid={!!errors.ref} /></Field>
                  <div className="md:col-span-2">
                    <span className="mb-1.5 block text-sm font-bold">تصویر رسید (اختیاری ولی توصیه می‌شود)</span>
                    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-surface-2 p-6 text-center transition hover:border-brand/50">
                      {receipt ? (
                        <span className="relative h-40 w-full"><Image src={receipt} alt="رسید" fill className="object-contain" unoptimized /></span>
                      ) : (
                        <>
                          <Upload className="h-7 w-7 text-brand" />
                          <span className="text-sm font-bold">انتخاب یا رها کردن تصویر رسید</span>
                          <span className="text-xs text-muted">JPG یا PNG تا ۵ مگابایت</span>
                        </>
                      )}
                      <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const file = e.target.files?.[0]; if (file) setReceipt(URL.createObjectURL(file)); }} />
                    </label>
                  </div>
                </div>
                <button className="mt-5 h-13 w-full rounded-2xl bg-brand text-[15px] font-black text-white transition hover:bg-brand-strong md:w-auto md:px-10">ثبت پرداخت</button>
              </form>
            </>
          )}

          {order.status !== "pending_payment" && (
            <section className="rounded-[28px] border border-line bg-surface p-6 text-center md:p-10">
              {order.status === "awaiting_review" && <StateBox icon={<Hourglass className="h-8 w-8" />} tone="text-sky-500 bg-sky-500/10" title="پرداخت شما ثبت شد" text="کارشناسان ما در حال بررسی پرداخت هستند. معمولاً کمتر از ۳۰ دقیقه طول می‌کشد. نتیجه از طریق پیامک و واتساپ اطلاع‌رسانی می‌شود." />}
              {(order.status === "confirmed" || order.status === "completed") && (
                <StateBox icon={<CheckCircle2 className="h-8 w-8" />} tone="text-success bg-success/10" title="رزرو شما قطعی شد 🎉" text="واچر سفر شما صادر شد. آن را دانلود کنید یا هنگام مراجعه از روی گوشی نشان دهید.">
                  <button className="mt-5 inline-flex h-12 items-center gap-2 rounded-2xl bg-brand px-6 text-sm font-bold text-white"><Download className="h-4 w-4" />دانلود واچر</button>
                </StateBox>
              )}
              {(order.status === "rejected" || order.status === "cancelled") && (
                <StateBox icon={<AlertTriangle className="h-8 w-8" />} tone="text-danger bg-danger/10" title={order.status === "rejected" ? "پرداخت تأیید نشد" : "سفارش لغو شد"} text={order.adminNote ?? "برای اطلاعات بیشتر با پشتیبانی تماس بگیرید."} />
              )}
              {order.payment && (
                <dl className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3 rounded-2xl bg-surface-2 p-4 text-xs">
                  <div><dt className="text-muted">کارت</dt><dd className="ltr mt-1 font-bold">**** {toFa(order.payment.cardLast4)}</dd></div>
                  <div><dt className="text-muted">پیگیری</dt><dd className="mt-1 font-bold">{toFa(order.payment.refNumber)}</dd></div>
                  <div><dt className="text-muted">زمان</dt><dd className="mt-1 font-bold">{faDate(order.payment.paidAt, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</dd></div>
                </dl>
              )}
              <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`سفارش ${order.code}`)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand"><MessageCircle className="h-4 w-4" />پیگیری در واتساپ</a>
            </section>
          )}
        </div>

        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-[28px] border border-line bg-surface shadow-card">
            <div className="relative h-36">
              <Image src={order.productImage} alt="" fill sizes="360px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <p className="absolute bottom-3 right-4 left-4 text-sm font-extrabold text-white">{order.productTitle}</p>
            </div>
            <dl className="space-y-3 p-5 text-sm">
              <div className="flex justify-between"><dt className="text-muted">کد سفارش</dt><dd className="ltr font-black">{order.code}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">وضعیت</dt><dd><StatusBadge status={order.status} /></dd></div>
              <div className="flex justify-between gap-3"><dt className="shrink-0 text-muted">سرویس</dt><dd className="text-left font-semibold">{order.optionTitle}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">تاریخ</dt><dd className="font-semibold">{faDate(order.date)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">تعداد</dt><dd className="font-semibold">{toFa(order.quantity)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">ثبت سفارش</dt><dd className="font-semibold">{faDateTime(order.createdAt)}</dd></div>
              <div className="flex justify-between border-t border-dashed border-line pt-3"><dt className="font-bold">مبلغ کل</dt><dd className="font-black text-brand">{toFa(order.total)} تومان</dd></div>
            </dl>
            {order.payment?.receipt && <p className="flex items-center gap-1.5 border-t border-line px-5 py-3 text-xs text-muted"><FileImage className="h-4 w-4" />رسید پیوست شده</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}

function StateBox({ icon, tone, title, text, children }: { icon: React.ReactNode; tone: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <div>
      <span className={`mx-auto grid h-16 w-16 place-items-center rounded-3xl ${tone}`}>{icon}</span>
      <h1 className="mt-4 text-xl font-black">{title}</h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-muted">{text}</p>
      {children}
    </div>
  );
}
