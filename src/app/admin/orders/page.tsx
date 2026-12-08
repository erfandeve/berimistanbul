"use client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Download, Eye } from "lucide-react";
import { useAdmin } from "@/lib/admin-store";
import type { OrderStatus } from "@/lib/types";
import { orderStatusMeta, typeMeta } from "@/lib/catalog";
import { faDate, toFa } from "@/lib/utils";
import { Empty, PageHeader, SearchInput, Table, Tabs, Td, Th } from "@/components/admin/ui";
import { StatusBadge } from "@/components/ui/StatusBadge";

function OrdersInner() {
  const orders = useAdmin((d) => d.orders);
  const sp = useSearchParams();
  const [status, setStatus] = useState<"all" | OrderStatus>((sp.get("status") as OrderStatus) ?? "all");
  const [q, setQ] = useState("");
  const list = orders.filter((o) => (status === "all" || o.status === status) && (!q || [o.code, o.customer.name, o.customer.phone, o.productTitle].some((s) => s.includes(q))));

  const exportCsv = () => {
    const rows = [["کد", "مشتری", "موبایل", "محصول", "مبلغ", "وضعیت", "تاریخ"], ...list.map((o) => [o.code, o.customer.name, o.customer.phone, o.productTitle, String(o.total), orderStatusMeta[o.status].label, o.createdAt])];
    const blob = new Blob(["﻿" + rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "orders.csv";
    a.click();
  };

  return (
    <>
      <PageHeader title="سفارش‌ها" subtitle="مدیریت رزروها و تأیید پرداخت‌های کارت به کارت" actions={<button onClick={exportCsv} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-bold hover:border-brand hover:text-brand"><Download className="h-4 w-4" />خروجی اکسل</button>} />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          value={status}
          onChange={setStatus}
          items={[{ value: "all" as const, label: "همه", count: orders.length }, ...(Object.keys(orderStatusMeta) as OrderStatus[]).map((s) => ({ value: s, label: orderStatusMeta[s].label, count: orders.filter((o) => o.status === s).length }))]}
        />
        <SearchInput value={q} onChange={setQ} placeholder="کد، نام یا موبایل…" />
      </div>
      {list.length === 0 ? (
        <Empty text="سفارشی یافت نشد." />
      ) : (
        <Table>
          <thead><tr><Th>سفارش</Th><Th>مشتری</Th><Th>نوع</Th><Th>تاریخ سرویس</Th><Th>مبلغ (تومان)</Th><Th>وضعیت</Th><Th /></tr></thead>
          <tbody>
            {list.map((o) => (
              <tr key={o.code}>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl"><Image src={o.productImage} alt="" fill sizes="40px" className="object-cover" /></div>
                    <div><p className="max-w-[220px] truncate font-bold">{o.productTitle}</p><p className="ltr text-right text-xs text-muted">{o.code}</p></div>
                  </div>
                </Td>
                <Td><p className="font-semibold">{o.customer.name}</p><p className="ltr text-right text-xs text-muted">{o.customer.phone}</p></Td>
                <Td><span className="rounded-lg bg-surface-2 px-2 py-1 text-xs font-bold">{typeMeta[o.productType].label}</span></Td>
                <Td>{faDate(o.date)}</Td>
                <Td className="font-black">{toFa(o.total)}</Td>
                <Td><StatusBadge status={o.status} /></Td>
                <Td><Link href={`/admin/orders/${o.code}`} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-brand-soft px-3 text-xs font-bold text-brand-strong hover:bg-brand hover:text-white"><Eye className="h-4 w-4" />بررسی</Link></Td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}

export default function OrdersPage() {
  return <Suspense><OrdersInner /></Suspense>;
}
