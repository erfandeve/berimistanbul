import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BedDouble, Briefcase, CalendarClock, Check, Clock, Fuel, LogIn, LogOut, MapPin, Plane, Settings2, ShieldCheck, Star, Users, Wallet, X } from "lucide-react";
import type { Product, ProductType } from "@/lib/types";
import { getProduct, getProducts, getRelated, getReviews } from "@/lib/data";
import { productUrl, typeMeta } from "@/lib/catalog";
import { site } from "@/lib/site";
import { toFa } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Rating } from "@/components/ui/Rating";
import { JsonLd } from "@/components/ui/JsonLd";
import { Gallery } from "./Gallery";
import { BookingWidget } from "./BookingWidget";
import { RichText } from "./RichText";
import { ReviewSection } from "./ReviewSection";
import { ProductCard } from "./ProductCard";
import { Rail, SectionHeader } from "@/components/ui/Section";

export function detailStaticParams(type: ProductType) {
  return async () => (await getProducts({ type })).map((p) => ({ slug: p.slug }));
}

export function detailMetadata(type: ProductType) {
  return async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
    const { slug } = await params;
    const p = await getProduct(type, slug);
    if (!p) return { title: "یافت نشد" };
    const title = p.seoTitle ?? `${p.title}${p.type === "activity" ? " | خرید بلیط" : ""}`;
    const description = p.seoDescription ?? `${p.summary} قیمت از ${toFa(p.price)} تومان.`;
    return {
      title,
      description,
      alternates: { canonical: productUrl(p) },
      openGraph: { title, description, images: [{ url: p.images[0], width: 1600, height: 1000, alt: p.title }], type: "website" },
    };
  };
}

export async function ProductDetail({ type, slug }: { type: ProductType; slug: string }) {
  const p = await getProduct(type, slug);
  if (!p) notFound();
  const [reviews, related] = await Promise.all([getReviews(p.id), getRelated(p.id, p.type)]);
  const url = new URL(productUrl(p), site.url).toString();

  return (
    <div className="container-x pt-6 pb-24 lg:pb-10">
      <JsonLd data={productSchema(p, url)} />
      <Breadcrumbs items={[{ name: typeMeta[p.type].plural, href: typeMeta[p.type].path }, { name: p.title }]} />

      <header className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          {p.badges?.map((b) => <span key={b} className="rounded-full bg-accent-soft px-3 py-1 text-xs font-bold text-accent">{b}</span>)}
          {p.hotel && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-[#b07d00] dark:text-gold">
              {Array.from({ length: p.hotel.stars }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
            </span>
          )}
        </div>
        <h1 className="mt-3 text-2xl font-black leading-[1.5] md:text-[32px]">{p.title}</h1>
        <p className="ltr mt-1 text-right text-sm font-semibold text-muted">{p.titleEn}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <a href="#reviews"><Rating value={p.rating} count={p.reviewsCount} size="md" /></a>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{p.location}</span>
          {p.duration && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{p.duration}</span>}
        </div>
      </header>

      <div className="mt-6 grid gap-8 grid-cols-1 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0 space-y-10">
          <Gallery images={p.images} alt={p.title} />

          <QuickFacts p={p} />

          <section>
            <h2 className="mb-2 text-xl font-black">درباره {typeMeta[p.type].label === "تفریحات" ? "این تجربه" : `این ${typeMeta[p.type].label}`}</h2>
            <p className="mb-2 text-[15px] font-semibold leading-8">{p.summary}</p>
            <RichText text={p.description} />
          </section>

          {(p.includes?.length || p.excludes?.length) && (
            <section className="grid gap-4 md:grid-cols-2">
              {p.includes?.length ? (
                <div className="rounded-3xl border border-line bg-surface p-5">
                  <h3 className="mb-3 font-extrabold">خدمات شامل</h3>
                  <ul className="space-y-2.5 text-sm">{p.includes.map((x) => <li key={x} className="flex gap-2"><Check className="h-5 w-5 shrink-0 rounded-full bg-success/15 p-0.5 text-success" />{x}</li>)}</ul>
                </div>
              ) : null}
              {p.excludes?.length ? (
                <div className="rounded-3xl border border-line bg-surface p-5">
                  <h3 className="mb-3 font-extrabold">خدمات غیر شامل</h3>
                  <ul className="space-y-2.5 text-sm">{p.excludes.map((x) => <li key={x} className="flex gap-2"><X className="h-5 w-5 shrink-0 rounded-full bg-danger/10 p-0.5 text-danger" />{x}</li>)}</ul>
                </div>
              ) : null}
            </section>
          )}

          {p.hotel && (
            <section>
              <h2 className="mb-4 text-xl font-black">امکانات هتل</h2>
              <div className="flex flex-wrap gap-2">{p.hotel.amenities.map((a) => <span key={a} className="rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold">{a}</span>)}</div>
            </section>
          )}

          <section className="rounded-3xl bg-brand-soft/60 p-5 md:p-6">
            <h2 className="flex items-center gap-2 text-lg font-black"><Wallet className="h-5 w-5 text-brand" />نحوه پرداخت</h2>
            <p className="mt-2 text-sm leading-7">
              پس از ثبت رزرو، شماره کارت به شما نمایش داده می‌شود. مبلغ را <b>کارت به کارت</b> کنید و شماره پیگیری یا تصویر رسید را در صفحه سفارش ثبت کنید. کارشناسان ما پرداخت را بررسی و {p.type === "car" ? "قرارداد اجاره" : "واچر"} را برای شما صادر می‌کنند.
            </p>
          </section>

          <ReviewSection reviews={reviews} rating={p.rating} count={p.reviewsCount} />
        </div>

        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start" id="book">
          <BookingWidget p={p} />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeader title={`${typeMeta[p.type].plural} مشابه`} href={typeMeta[p.type].path} />
          <Rail>{related.map((r) => <ProductCard key={r.id} p={r} />)}</Rail>
        </section>
      )}

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-[60px] z-30 flex items-center justify-between gap-3 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur lg:hidden">
        <div>
          <span className="text-[11px] text-muted">{typeMeta[p.type].unit} از</span>
          <p className="text-lg font-black leading-6">{toFa(p.price)} <span className="text-xs font-normal text-muted">تومان</span></p>
        </div>
        <a href="#book" className="h-12 rounded-2xl bg-accent px-7 text-sm font-black leading-[48px] text-white">رزرو کنید</a>
      </div>
    </div>
  );
}

function QuickFacts({ p }: { p: Product }) {
  const facts: { icon: typeof Clock; label: string; value: string }[] = [];
  if (p.car) {
    facts.push(
      { icon: Users, label: "ظرفیت", value: `${toFa(p.car.seats)} نفر` },
      { icon: Settings2, label: "گیربکس", value: p.car.transmission },
      { icon: Fuel, label: "سوخت", value: p.car.fuel },
      { icon: Briefcase, label: "چمدان", value: `${toFa(p.car.bags)} عدد` },
      { icon: CalendarClock, label: "مدل", value: toFa(p.car.year) },
      { icon: ShieldCheck, label: "ودیعه", value: `${toFa(p.car.deposit)} تومان` },
    );
  } else if (p.hotel) {
    facts.push(
      { icon: Star, label: "درجه", value: `${toFa(p.hotel.stars)} ستاره` },
      { icon: MapPin, label: "منطقه", value: p.hotel.area },
      { icon: LogIn, label: "ورود", value: p.hotel.checkIn },
      { icon: LogOut, label: "خروج", value: p.hotel.checkOut },
    );
  } else if (p.tour) {
    facts.push(
      { icon: Clock, label: "مدت", value: p.duration ?? "" },
      { icon: Plane, label: "ایرلاین", value: p.tour.airline },
      { icon: BedDouble, label: "اقامت", value: `${toFa(p.tour.nights)} شب` },
      { icon: ShieldCheck, label: "ترانسفر", value: p.tour.transfer ? "دارد" : "ندارد" },
    );
  }
  return (
    <section>
      {facts.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><f.icon className="h-5 w-5" /></span>
              <div className="min-w-0"><p className="text-[11px] text-muted">{f.label}</p><p className="truncate text-sm font-bold">{f.value}</p></div>
            </div>
          ))}
        </div>
      )}
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.highlights.map((h) => (
          <li key={h} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3.5 py-1.5 text-xs font-bold"><Check className="h-3.5 w-3.5 text-success" />{h}</li>
        ))}
      </ul>
    </section>
  );
}

function productSchema(p: Product, url: string) {
  const offers = {
    "@type": "AggregateOffer",
    priceCurrency: "IRR",
    lowPrice: Math.min(...p.options.map((o) => o.price)) * 10,
    highPrice: Math.max(...p.options.map((o) => o.price)) * 10,
    offerCount: p.options.length,
    availability: "https://schema.org/InStock",
    url,
  };
  const rating = { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviewsCount, bestRating: 5 };
  if (p.type === "hotel")
    return { "@context": "https://schema.org", "@type": "Hotel", name: p.title, description: p.summary, image: p.images, url, starRating: { "@type": "Rating", ratingValue: p.hotel?.stars }, address: { "@type": "PostalAddress", addressLocality: "Istanbul", streetAddress: p.location, addressCountry: "TR" }, aggregateRating: rating, priceRange: `${toFa(p.price)} تومان` };
  return {
    "@context": "https://schema.org",
    "@type": p.type === "tour" ? ["Product", "TouristTrip"] : "Product",
    name: p.title,
    alternateName: p.titleEn,
    description: p.summary,
    image: p.images,
    url,
    brand: { "@type": "Brand", name: site.name },
    category: typeMeta[p.type].label,
    aggregateRating: rating,
    offers,
  };
}
