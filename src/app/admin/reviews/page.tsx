"use client";
import { useState } from "react";
import { Check, EyeOff, MessageSquareReply, Trash2 } from "lucide-react";
import { admin, useAdmin } from "@/lib/admin-store";
import { faDate } from "@/lib/utils";
import { Empty, PageHeader, Tabs } from "@/components/admin/ui";
import { Stars } from "@/components/ui/Rating";
import { Textarea } from "@/components/forms/Field";
import { toast } from "@/components/admin/toast";

export default function ReviewsPage() {
  const reviews = useAdmin((d) => d.reviews);
  const products = useAdmin((d) => d.products);
  const [tab, setTab] = useState<"pending" | "approved" | "all">("pending");
  const [replying, setReplying] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const list = reviews.filter((r) => tab === "all" || (tab === "pending" ? !r.approved : r.approved));

  return (
    <>
      <PageHeader title="نظرات کاربران" subtitle="نظرات پس از تأیید شما در سایت نمایش داده می‌شوند" />
      <div className="mb-4">
        <Tabs value={tab} onChange={setTab} items={[{ value: "pending" as const, label: "در انتظار تأیید", count: reviews.filter((r) => !r.approved).length }, { value: "approved" as const, label: "تأیید شده", count: reviews.filter((r) => r.approved).length }, { value: "all" as const, label: "همه" }]} />
      </div>
      {list.length === 0 ? <Empty text="نظری در این بخش نیست." /> : (
        <div className="space-y-3">
          {list.map((r) => (
            <article key={r.id} className="rounded-3xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold">{r.name} <span className="text-xs font-normal text-muted">· {faDate(r.date)}</span></p>
                  <p className="mt-0.5 text-xs text-brand">{products.find((p) => p.id === r.productId)?.title}</p>
                </div>
                <Stars value={r.rating} />
              </div>
              <p className="mt-3 text-sm leading-7">{r.body}</p>
              {r.reply && <p className="mt-3 rounded-2xl bg-brand-soft/60 p-3 text-sm"><b className="text-brand-strong">پاسخ شما: </b>{r.reply}</p>}
              {replying === r.id && (
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <Textarea rows={2} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="پاسخ پشتیبانی…" />
                  <button onClick={() => { admin.patch("reviews", r.id, { reply }); setReplying(null); toast("پاسخ ثبت شد"); }} className="h-12 shrink-0 rounded-2xl bg-brand px-5 text-sm font-bold text-white">ارسال</button>
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                {r.approved ? (
                  <button onClick={() => { admin.patch("reviews", r.id, { approved: false }); toast("نظر مخفی شد"); }} className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-xs font-bold"><EyeOff className="h-4 w-4" />مخفی کردن</button>
                ) : (
                  <button onClick={() => { admin.patch("reviews", r.id, { approved: true }); toast("نظر تأیید و منتشر شد"); }} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-success px-3 text-xs font-bold text-white"><Check className="h-4 w-4" />تأیید و انتشار</button>
                )}
                <button onClick={() => { setReplying(r.id); setReply(r.reply ?? ""); }} className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line px-3 text-xs font-bold"><MessageSquareReply className="h-4 w-4" />پاسخ</button>
                <button onClick={() => { admin.remove("reviews", r.id); toast("نظر حذف شد", "err"); }} className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold text-danger hover:bg-danger/10"><Trash2 className="h-4 w-4" />حذف</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
