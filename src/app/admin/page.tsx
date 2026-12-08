"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpLeft, Check, Clock, Package, ShoppingBag, TrendingUp, Users, Wallet, X } from "lucide-react";
import { admin, useAdmin } from "@/lib/admin-store";
import { faDate, toFa } from "@/lib/utils";
import { Card, PageHeader } from "@/components/admin/ui";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { toast } from "@/components/admin/toast";
import { typeMeta } from "@/lib/catalog";

// Deterministic demo series for the revenue chart (replaced by real aggregates in the backend phase).
const demoSeries = [42, 58, 51, 66, 49, 72, 88, 64, 79, 95, 83, 101, 92, 118].map((v) => v * 1_000_000);

export default function Dashboard() {
  const orders = useAdmin((d) => d.orders);
  const users = useAdmin((d) => d.users);
  const products = useAdmin((d) => d.products);
  const [hover, setHover] = useState<number | null>(null);

  const paid = orders.filter((o) => o.status === "confirmed" || o.status === "completed");
  const revenue = paid.reduce((s, o) => s + o.total, 0);
  const pending = orders.filter((o) => o.status === "awaiting_review");
  const byType = useMemo(() => {
    const m: Record<string, number> = { activity: 0, tour: 0, hotel: 0, car: 0 };
    orders.forEach((o) => (m[o.productType] += o.total));
    const total = Object.values(m).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(m).map(([k, v]) => ({ k, v, pct: Math.round((v / total) * 100) }));
  }, [orders]);

  const days = demoSeries.map((v, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (demoSeries.length - 1 - i));
    return { d, v };
  });
  const max = Math.max(...demoSeries);

  const kpis = [
    { label: "درآمد تأیید شده", value: `${toFa(Math.round(revenue / 1_000_000))} م`, sub: "میلیون تومان", icon: Wallet, tone: "from-brand to-brand-strong", delta: "+۱۸٪" },
    { label: "کل سفارش‌ها", value: toFa(orders.length), sub: "سفارش", icon: ShoppingBag, tone: "from-sky-500 to-indigo-600", delta: "+۱۲٪" },
    { label: "منتظر تأیید پرداخت", value: toFa(pending.length), sub: "نیاز به بررسی", icon: Clock, tone: "from-amber-400 to-orange-500" },
    { label: "کاربران", value: toFa(users.length), sub: "کاربر ثبت‌نامی", icon: Users, tone: "from-fuchsia-500 to-rose-500", delta: "+۸٪" },
  ];

  const decide = (code: string, ok: boolean) => {
    admin.patch("orders", code, { status: ok ? "confirmed" : "rejected", adminNote: ok ? undefined : "پرداخت تأیید نشد." });
    toast(ok ? "پرداخت تأیید شد و واچر برای مشتری ارسال شد" : "پرداخت رد شد", ok ? "ok" : "err");
  };

  return (
    <>
      <PageHeader title="سلام، خوش آمدید 👋" subtitle={`امروز ${faDate(new Date(), { weekday: "long", day: "numeric", month: "long", year: "numeric" })}`} actions={<Link href="/admin/products/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-strong"><Package className="h-4 w-4" />افزودن محصول</Link>} />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="relative overflow-hidden rounded-3xl border border-line bg-surface p-5">
            <div className="flex items-start justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${k.tone} text-white shadow-lg`}><k.icon className="h-5 w-5" /></span>
              {k.delta && <span className="inline-flex items-center gap-0.5 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-bold text-success"><TrendingUp className="h-3 w-3" />{k.delta}</span>}
            </div>
            <p className="mt-4 text-2xl font-black md:text-[28px]">{k.value}</p>
            <p className="mt-0.5 text-xs text-muted">{k.label} · {k.sub}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 grid-cols-1 xl:grid-cols-[1fr_360px]">
        <Card title="فروش ۱۴ روز اخیر" action={<span className="text-xs text-muted">میلیون تومان</span>}>
          <div className="relative h-64" onMouseLeave={() => setHover(null)}>
            <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3].map((i) => <div key={i} className="border-t border-dashed border-line" />)}
            </div>
            <div className="relative flex h-full items-end gap-1.5 md:gap-2.5">
              {days.map(({ d, v }, i) => (
                <div key={i} className="group relative flex h-full flex-1 flex-col justify-end" onMouseEnter={() => setHover(i)}>
                  {hover === i && (
                    <div className="absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-navy px-3 py-2 text-xs text-white shadow-lg" style={{ bottom: `${(v / max) * 100}%` }}>
                      <b>{toFa(v / 1_000_000)}</b> میلیون<br /><span className="text-white/60">{faDate(d, { day: "numeric", month: "short" })}</span>
                    </div>
                  )}
                  <div className={`w-full rounded-t-lg transition-all ${hover === i ? "bg-brand" : i === days.length - 1 ? "bg-brand" : "bg-brand/25"}`} style={{ height: `${(v / max) * 100}%` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex gap-1.5 md:gap-2.5">
            {days.map(({ d }, i) => <span key={i} className="flex-1 text-center text-[10px] text-muted">{i % 2 === 0 ? faDate(d, { day: "numeric" }) : ""}</span>)}
          </div>
        </Card>

        <Card title="سهم فروش هر بخش">
          <div className="flex h-3 overflow-hidden rounded-full">
            {byType.map((t, i) => <span key={t.k} style={{ width: `${t.pct}%` }} className={["bg-brand", "bg-sky-500", "bg-amber-400", "bg-rose-400"][i]} />)}
          </div>
          <ul className="mt-5 space-y-3.5">
            {byType.map((t, i) => (
              <li key={t.k} className="flex items-center gap-3 text-sm">
                <span className={`h-3 w-3 rounded ${["bg-brand", "bg-sky-500", "bg-amber-400", "bg-rose-400"][i]}`} />
                <span className="font-semibold">{typeMeta[t.k as keyof typeof typeMeta].plural}</span>
                <span className="mr-auto text-muted">{toFa(t.pct)}٪</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl bg-surface-2 p-4">
            <p className="text-xs text-muted">محصولات فعال</p>
            <p className="mt-1 text-xl font-black">{toFa(products.filter((p) => p.published).length)} <span className="text-sm font-normal text-muted">از {toFa(products.length)}</span></p>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 grid-cols-1 xl:grid-cols-[1fr_420px]">
        <Card title="آخرین سفارش‌ها" action={<Link href="/admin/orders" className="inline-flex items-center gap-1 text-sm font-bold text-brand">همه<ArrowUpLeft className="h-4 w-4" /></Link>}>
          <ul className="divide-y divide-line">
            {orders.slice(0, 6).map((o) => (
              <li key={o.code}>
                <Link href={`/admin/orders/${o.code}`} className="-mx-2 flex items-center gap-3 rounded-2xl px-2 py-3 hover:bg-surface-2">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl"><Image src={o.productImage} alt="" fill sizes="44px" className="object-cover" /></div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{o.productTitle}</p>
                    <p className="text-xs text-muted">{o.customer.name} · <span className="ltr">{o.code}</span></p>
                  </div>
                  <div className="hidden text-left sm:block"><p className="text-sm font-black">{toFa(o.total)}</p><p className="text-[11px] text-muted">تومان</p></div>
                  <StatusBadge status={o.status} />
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="صف تأیید پرداخت" action={<span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-bold text-accent">{toFa(pending.length)} مورد</span>}>
          {pending.length === 0 ? (
            <p className="rounded-2xl bg-surface-2 p-6 text-center text-sm text-muted">همه پرداخت‌ها بررسی شده‌اند ✨</p>
          ) : (
            <ul className="space-y-3">
              {pending.map((o) => (
                <li key={o.code} className="rounded-2xl border border-line p-4">
                  <div className="flex items-center justify-between">
                    <Link href={`/admin/orders/${o.code}`} className="text-sm font-bold hover:text-brand">{o.customer.name}</Link>
                    <span className="text-sm font-black text-brand">{toFa(o.total)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">کارت ****{toFa(o.payment?.cardLast4 ?? "")} · پیگیری {toFa(o.payment?.refNumber ?? "")}</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button onClick={() => decide(o.code, true)} className="inline-flex h-9 items-center justify-center gap-1 rounded-xl bg-success text-xs font-bold text-white"><Check className="h-4 w-4" />تأیید</button>
                    <button onClick={() => decide(o.code, false)} className="inline-flex h-9 items-center justify-center gap-1 rounded-xl bg-danger/10 text-xs font-bold text-danger"><X className="h-4 w-4" />رد</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
