"use client";
import { useState } from "react";
import { MessageSquareReply, Star } from "lucide-react";
import type { Review } from "@/lib/types";
import { cn, faDate, toFa } from "@/lib/utils";
import { Stars } from "@/components/ui/Rating";
import { useStore } from "@/lib/client-store";
import Link from "next/link";

export function ReviewSection({ reviews, rating, count }: { reviews: Review[]; rating: number; count: number }) {
  const user = useStore((s) => s.user);
  const [score, setScore] = useState(5);
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section id="reviews" className="scroll-mt-28">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-black">نظرات مسافران</h2>
        <div className="flex items-center gap-2 rounded-2xl bg-surface-2 px-4 py-2">
          <b className="text-2xl font-black">{toFa(rating.toFixed(1))}</b>
          <div><Stars value={rating} /><p className="text-xs text-muted">{toFa(count)} نظر</p></div>
        </div>
      </div>
      <div className="mt-5 space-y-3">
        {reviews.length === 0 && <p className="rounded-2xl bg-surface-2 p-5 text-sm text-muted">هنوز نظری ثبت نشده؛ اولین نفر باشید.</p>}
        {reviews.map((r) => (
          <article key={r.id} className="rounded-3xl border border-line bg-surface p-5">
            <header className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft font-black text-brand">{r.name[0]}</span>
                <div>
                  <p className="text-sm font-bold">{r.name}</p>
                  <time className="text-xs text-muted">{faDate(r.date)}</time>
                </div>
              </div>
              <Stars value={r.rating} />
            </header>
            <p className="mt-3 text-sm leading-7">{r.body}</p>
            {r.reply && (
              <div className="mt-3 flex gap-2 rounded-2xl bg-brand-soft/60 p-3 text-sm">
                <MessageSquareReply className="h-4 w-4 shrink-0 text-brand" />
                <p><b className="text-brand-strong">پاسخ پشتیبانی: </b>{r.reply}</p>
              </div>
            )}
          </article>
        ))}
      </div>
      <div className="mt-6 rounded-3xl border border-line bg-surface p-5">
        <h3 className="font-extrabold">نظر خود را بنویسید</h3>
        {!user ? (
          <p className="mt-2 text-sm text-muted">برای ثبت نظر <Link href="/login" className="font-bold text-brand">وارد حساب کاربری</Link> شوید.</p>
        ) : sent ? (
          <p className="mt-3 rounded-2xl bg-success/10 p-4 text-sm font-semibold text-success">ممنون! نظر شما پس از تأیید مدیر نمایش داده می‌شود.</p>
        ) : (
          <form className="mt-3 space-y-3" onSubmit={(e) => { e.preventDefault(); if (body.trim().length > 4) setSent(true); }}>
            <div className="flex gap-1" role="radiogroup" aria-label="امتیاز">
              {[1, 2, 3, 4, 5].map((i) => (
                <button type="button" key={i} role="radio" aria-checked={score === i} onClick={() => setScore(i)} aria-label={`${i} ستاره`}>
                  <Star className={cn("h-7 w-7 transition", i <= score ? "fill-gold text-gold" : "text-line")} />
                </button>
              ))}
            </div>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={3} placeholder="تجربه خود را با دیگران به اشتراک بگذارید…" className="w-full rounded-2xl border border-line bg-surface-2 p-3 text-sm outline-none focus:border-brand focus:bg-surface" />
            <button className="h-11 rounded-xl bg-brand px-6 text-sm font-bold text-white hover:bg-brand-strong">ثبت نظر</button>
          </form>
        )}
      </div>
    </section>
  );
}
