import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Users, Fuel, Settings2 } from "lucide-react";
import type { Product } from "@/lib/types";
import { productUrl, typeMeta } from "@/lib/catalog";
import { cn, toFa } from "@/lib/utils";
import { Rating } from "@/components/ui/Rating";
import { SaveButton } from "./SaveButton";

export function ProductCard({ p, className, priority }: { p: Product; className?: string; priority?: boolean }) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <article
      className={cn(
        "group relative flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5 sm:w-[300px] md:w-auto md:max-w-none",
        className,
      )}
    >
      <Link href={productUrl(p)} className="absolute inset-0 z-10" aria-label={p.title} />
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={p.images[0]}
          alt={p.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 80vw, (max-width: 1200px) 33vw, 300px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute right-3 top-3 flex flex-wrap gap-1.5">
          {discount > 0 && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-black text-white">{toFa(discount)}٪ تخفیف</span>}
          {p.badges?.slice(0, 1).map((b) => (
            <span key={b} className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy backdrop-blur">{b}</span>
          ))}
        </div>
        <SaveButton id={p.id} className="absolute left-3 top-3 z-20" />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-xs font-semibold text-white">
          <MapPin className="h-3.5 w-3.5" />
          {p.location}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-brand">{p.hotel ? `هتل ${toFa(p.hotel.stars)} ستاره` : typeMeta[p.type].label}</span>
          <Rating value={p.rating} count={p.reviewsCount} />
        </div>
        <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-extrabold leading-snug">{p.title}</h3>
        <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
          {p.duration && (
            <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{p.duration}</span>
          )}
          {p.car && (
            <>
              <span className="inline-flex items-center gap-1"><Users className="h-3.5 w-3.5" />{toFa(p.car.seats)} نفر</span>
              <span className="inline-flex items-center gap-1"><Settings2 className="h-3.5 w-3.5" />{p.car.transmission}</span>
              <span className="inline-flex items-center gap-1"><Fuel className="h-3.5 w-3.5" />{p.car.fuel}</span>
            </>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-dashed border-line pt-3.5 mt-4">
          <span className="text-[11px] text-muted">{typeMeta[p.type].unit}</span>
          <div className="text-left">
            {p.oldPrice && <del className="block text-[11px] text-muted">{toFa(p.oldPrice)}</del>}
            <span className="text-[11px] text-muted">از </span>
            <b className="text-lg font-black text-fg">{toFa(p.price)}</b>
            <span className="mr-1 text-[11px] text-muted">تومان</span>
          </div>
        </div>
      </div>
    </article>
  );
}
