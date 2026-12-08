"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, PackageOpen } from "lucide-react";
import { useStore } from "@/lib/client-store";
import { sampleOrders } from "@/lib/mock/content";
import { cn, faDate, toFa } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { OrderStatus } from "@/lib/types";

const tabs: { key: string; label: string; match: (s: OrderStatus) => boolean }[] = [
  { key: "all", label: "همه", match: () => true },
  { key: "pay", label: "در انتظار پرداخت", match: (s) => s === "pending_payment" },
  { key: "review", label: "در حال بررسی", match: (s) => s === "awaiting_review" },
  { key: "ok", label: "قطعی شده", match: (s) => s === "confirmed" || s === "completed" },
  { key: "bad", label: "لغو / رد شده", match: (s) => s === "rejected" || s === "cancelled" },
];

export default function MyOrdersPage() {
  const user = useStore((s) => s.user);
  const mine = useStore((s) => s.orders);
  const demo = sampleOrders.filter((o) => o.customer.phone === user?.phone);
  const orders = [...mine, ...demo.filter((d) => !mine.some((m) => m.code === d.code))];
  const [tab, setTab] = useState("all");
  const list = orders.filter((o) => tabs.find((t) => t.key === tab)!.match(o.status));

  return (
    <div>
      <h1 className="text-xl font-black">سفارش‌های من</h1>
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={cn("shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition", tab === t.key ? "bg-navy text-white dark:bg-brand" : "bg-surface text-muted hover:text-fg")}>
            {t.label} <span className="opacity-70">({toFa(orders.filter((o) => t.match(o.status)).length)})</span>
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-[28px] border border-dashed border-line bg-surface p-12 text-center">
          <PackageOpen className="h-12 w-12 text-muted" />
          <p className="mt-3 font-bold">سفارشی در این بخش ندارید</p>
          <Link href="/activities" className="mt-4 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">مشاهده تفریحات</Link>
        </div>
      ) : (
        <ul className="mt-5 space-y-3">
          {list.map((o) => (
            <li key={o.code}>
              <Link href={`/orders/${o.code}`} className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-3.5 transition hover:border-brand/40 hover:shadow-card">
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl"><Image src={o.productImage} alt="" fill sizes="96px" className="object-cover" /></div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={o.status} />
                    <span className="ltr text-xs text-muted">{o.code}</span>
                  </div>
                  <p className="mt-1.5 truncate font-extrabold">{o.productTitle}</p>
                  <p className="mt-0.5 text-xs text-muted">{faDate(o.date)} · {toFa(o.total)} تومان</p>
                </div>
                {o.status === "pending_payment" ? (
                  <span className="hidden rounded-xl bg-accent px-4 py-2 text-xs font-black text-white sm:block">پرداخت</span>
                ) : (
                  <ChevronLeft className="h-5 w-5 text-muted transition group-hover:-translate-x-1" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
