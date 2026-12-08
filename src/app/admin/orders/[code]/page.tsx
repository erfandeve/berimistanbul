"use client";
import Image from "next/image";
import Link from "next/link";
import { use, useState } from "react";
import { ArrowRight, Check, FileUp, ImageOff, MessageCircle, Phone, X } from "lucide-react";
import { admin, useAdmin } from "@/lib/admin-store";
import type { OrderStatus } from "@/lib/types";
import { orderStatusMeta, typeMeta } from "@/lib/catalog";
import { faDate, faDateTime, toFa } from "@/lib/utils";
import { Card, PageHeader } from "@/components/admin/ui";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { toast } from "@/components/admin/toast";
import { Select, Textarea } from "@/components/forms/Field";

export default function OrderDetail({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const order = useAdmin((d) => d.orders.find((o) => o.code === code));
  const [note, setNote] = useState(order?.adminNote ?? "");
  if (!order) return <p className="text-muted">سفارش یافت نشد. <Link href="/admin/orders" className="text-brand">بازگشت</Link></p>;

  const set = (status: OrderStatus, msg: string) => {
    admin.patch("orders", code, { status, adminNote: note || undefined });
    toast(msg, status === "rejected" || status === "cancelled" ? "err" : "ok");
  };

  return (
    <>
      <Link href="/admin/orders" className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-brand"><ArrowRight className="h-4 w-4" />بازگشت به سفارش‌ها</Link>
      <PageHeader title={`سفارش ${order.code}`} subtitle={`ثبت شده در ${faDateTime(order.createdAt)}`} actions={<StatusBadge status={order.status} className="text-sm" />} />

      <div className="grid gap-6 grid-cols-1 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card title="اطلاعات رزرو">
            <div className="flex gap-4">
              <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-2xl"><Image src={order.productImage} alt="" fill sizes="128px" className="object-cover" /></div>
              <div>
                <span className="text-xs font-bold text-brand">{typeMeta[order.productType].label}</span>
                <p className="mt-1 font-extrabold">{order.productTitle}</p>
                <p className="mt-1 text-sm text-muted">{order.optionTitle}</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
              <Info k="تاریخ سرویس" v={faDate(order.date)} />
              {order.endDate && <Info k="تا تاریخ" v={faDate(order.endDate)} />}
              {order.pickup && <Info k="محل تحویل" v={order.pickup} />}
              <Info k="تعداد" v={toFa(order.quantity)} />
              <Info k="قیمت واحد" v={`${toFa(order.unitPrice)} ت`} />
              <Info k="مبلغ کل" v={`${toFa(order.total)} ت`} strong />
            </dl>
          </Card>

          <Card title="اطلاعات پرداخت کارت به کارت">
            {order.payment ? (
              <div className="grid gap-5 md:grid-cols-[1fr_220px]">
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <Info k="۴ رقم آخر کارت" v={`**** ${toFa(order.payment.cardLast4)}`} />
                  <Info k="شماره پیگیری" v={toFa(order.payment.refNumber)} />
                  <Info k="زمان ثبت" v={faDateTime(order.payment.paidAt)} />
                  <Info k={order.productType === "tour" ? "مبلغ مورد انتظار (۵۰٪)" : "مبلغ مورد انتظار"} v={`${toFa(order.productType === "tour" ? order.total / 2 : order.total)} ت`} strong />
                </dl>
                <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-2xl border border-dashed border-line bg-surface-2">
                  {order.payment.receipt ? <Image src={order.payment.receipt} alt="رسید" fill className="object-contain" unoptimized /> : <span className="flex flex-col items-center gap-2 text-xs text-muted"><ImageOff className="h-6 w-6" />رسید پیوست نشده</span>}
                </div>
              </div>
            ) : (
              <p className="rounded-2xl bg-gold/10 p-4 text-sm">مشتری هنوز اطلاعات پرداخت را ثبت نکرده است.</p>
            )}
            {order.status === "awaiting_review" && (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button onClick={() => set("confirmed", "پرداخت تأیید شد")} className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-success font-bold text-white"><Check className="h-5 w-5" />تأیید پرداخت و صدور واچر</button>
                <button onClick={() => set("rejected", "پرداخت رد شد")} className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-danger/10 font-bold text-danger"><X className="h-5 w-5" />رد پرداخت</button>
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="مشتری">
            <p className="font-extrabold">{order.customer.name}</p>
            <p className="ltr mt-1 text-right text-sm text-muted">{order.customer.phone}</p>
            {order.customer.email && <p className="ltr mt-1 text-right text-sm text-muted">{order.customer.email}</p>}
            {order.customer.travelers && <pre className="ltr mt-3 whitespace-pre-wrap rounded-xl bg-surface-2 p-3 text-left font-sans text-xs">{order.customer.travelers}</pre>}
            {order.customer.notes && <p className="mt-3 rounded-xl bg-surface-2 p-3 text-sm">{order.customer.notes}</p>}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={`tel:${order.customer.phone}`} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line text-sm font-bold hover:border-brand"><Phone className="h-4 w-4" />تماس</a>
              <a href={`https://wa.me/98${order.customer.phone.slice(1)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#25D366]/15 text-sm font-bold text-[#128C7E]"><MessageCircle className="h-4 w-4" />واتساپ</a>
            </div>
          </Card>

          <Card title="مدیریت وضعیت">
            <label className="block text-sm font-bold">
              تغییر وضعیت
              <Select className="mt-1.5" value={order.status} onChange={(e) => set(e.target.value as OrderStatus, "وضعیت سفارش به‌روزرسانی شد")}>
                {(Object.keys(orderStatusMeta) as OrderStatus[]).map((s) => <option key={s} value={s}>{orderStatusMeta[s].label}</option>)}
              </Select>
            </label>
            <label className="mt-4 block text-sm font-bold">
              یادداشت برای مشتری
              <Textarea className="mt-1.5" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="مثلاً دلیل رد پرداخت یا توضیحات واچر" />
            </label>
            <button onClick={() => { admin.patch("orders", code, { adminNote: note }); toast("یادداشت ذخیره شد"); }} className="mt-3 h-10 w-full rounded-xl bg-navy text-sm font-bold text-white dark:bg-brand">ذخیره یادداشت</button>
            <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line p-4 text-sm font-bold text-muted hover:border-brand hover:text-brand">
              <FileUp className="h-5 w-5" />آپلود واچر (PDF / تصویر)
              <input type="file" className="sr-only" accept="application/pdf,image/*" onChange={(e) => e.target.files?.[0] && toast(`واچر «${e.target.files[0].name}» پیوست شد`)} />
            </label>
          </Card>
        </div>
      </div>
    </>
  );
}

function Info({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className="rounded-2xl bg-surface-2 p-3">
      <dt className="text-[11px] text-muted">{k}</dt>
      <dd className={strong ? "mt-1 font-black text-brand" : "mt-1 font-bold"}>{v}</dd>
    </div>
  );
}
