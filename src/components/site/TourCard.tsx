import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Check, Clock, Plane } from "lucide-react";
import type { Product } from "@/lib/types";
import { productUrl } from "@/lib/catalog";
import { toFa } from "@/lib/utils";
import { Rating } from "@/components/ui/Rating";

export function TourCard({ p }: { p: Product }) {
  return (
    <article className="group relative grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition hover:shadow-xl sm:grid-cols-[42%_1fr]">
      <Link href={productUrl(p)} className="absolute inset-0 z-10" aria-label={p.title} />
      <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[260px]">
        <Image src={p.images[0]} alt={p.title} fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover transition duration-700 group-hover:scale-105" />
        {p.badges?.[0] && <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-black text-white">{p.badges[0]}</span>}
      </div>
      <div className="flex flex-col p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-bold text-brand-strong"><Plane className="h-3.5 w-3.5" />پرواز + هتل + ترانسفر</span>
          <Rating value={p.rating} count={p.reviewsCount} />
        </div>
        <h3 className="mt-3 text-lg font-black">{p.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted">{p.summary}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{p.duration}</span>
          {p.tour && <span className="inline-flex items-center gap-1"><Plane className="h-3.5 w-3.5" />{p.tour.airline}</span>}
        </div>
        {p.tour && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-muted" />
            {p.tour.departures.slice(0, 4).map((d) => (
              <span key={d} className="rounded-lg border border-line px-2 py-0.5 text-[11px] font-semibold">{d}</span>
            ))}
          </div>
        )}
        <ul className="mt-3 grid grid-cols-2 gap-1 text-xs text-muted">
          {p.highlights.slice(0, 4).map((h) => (
            <li key={h} className="inline-flex items-center gap-1"><Check className="h-3.5 w-3.5 text-success" />{h}</li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between pt-4">
          <span className="text-xs text-muted">هر نفر از</span>
          <div className="text-left">
            {p.oldPrice && <del className="ml-2 text-xs text-muted">{toFa(p.oldPrice)}</del>}
            <b className="text-xl font-black text-brand">{toFa(p.price)}</b>
            <span className="mr-1 text-xs text-muted">تومان</span>
          </div>
        </div>
      </div>
    </article>
  );
}
