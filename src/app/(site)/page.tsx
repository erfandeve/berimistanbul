import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BadgePercent, CreditCard, Headphones, MousePointerClick, ShieldCheck, Ticket, Wallet, Zap } from "lucide-react";
import { getCategories, getFaqs, getFeatured, getPosts, getProducts, getReviews, getSpecialOffers } from "@/lib/data";
import { IMG } from "@/lib/mock/products";
import { site } from "@/lib/site";
import { toFa, unsplash } from "@/lib/utils";
import { HeroSearch } from "@/components/site/HeroSearch";
import { ProductCard } from "@/components/site/ProductCard";
import { TourCard } from "@/components/site/TourCard";
import { PostCard } from "@/components/site/PostCard";
import { FaqList } from "@/components/site/FaqList";
import { Rail, SectionHeader } from "@/components/ui/Section";
import { CatIcon } from "@/components/ui/CatIcon";
import { Stars } from "@/components/ui/Rating";
import { JsonLd } from "@/components/ui/JsonLd";
import { LinkButton } from "@/components/ui/Button";

export default async function HomePage() {
  const [featured, offers, tours, hotels, cars, categories, reviews, posts, faqs] = await Promise.all([
    getFeatured(),
    getSpecialOffers(),
    getProducts({ type: "tour" }),
    getProducts({ type: "hotel" }),
    getProducts({ type: "car" }),
    getCategories(),
    getReviews(),
    getPosts(),
    getFaqs(),
  ]);
  const popularActivities = featured.filter((p) => p.type === "activity");

  const services = [
    { href: "/activities", title: "تفریحات و بلیط", sub: "بیش از ۵۰ جاذبه", img: IMG.mosqueDusk },
    { href: "/tours", title: "تور استانبول", sub: "پرواز + هتل + ترانسفر", img: IMG.plane },
    { href: "/hotels", title: "رزرو هتل", sub: "از ۳ تا ۵ ستاره", img: IMG.hotelNight },
    { href: "/car-rental", title: "اجاره خودرو", sub: "تحویل در هتل", img: IMG.bmwM4 },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TravelAgency",
              "@id": `${site.url}/#org`,
              name: site.name,
              alternateName: site.nameEn,
              url: site.url,
              telephone: site.phoneHref,
              email: site.email,
              areaServed: "Istanbul",
              aggregateRating: { "@type": "AggregateRating", ratingValue: 4.8, reviewCount: 2140 },
            },
            {
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              url: site.url,
              name: site.name,
              inLanguage: "fa-IR",
              potentialAction: { "@type": "SearchAction", target: `${site.url}/search?q={q}`, "query-input": "required name=q" },
            },
          ],
        }}
      />

      {/* ───────── Hero ───────── */}
      <section className="relative isolate overflow-hidden">
        <Image src={unsplash(IMG.skyline, 2400)} alt="نمای تنگه بسفر و مساجد تاریخی استانبول" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-navy/90 via-navy/60 to-navy/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-bg to-transparent" />
        <div className="container-x flex min-h-[560px] flex-col justify-center py-16 md:min-h-[620px]">
          <div className="animate-fade-up max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />
              تخفیف‌های ویژه پاییز تا ۲۵٪
            </span>
            <h1 className="mt-5 text-[34px] font-black leading-[1.35] text-white md:text-[52px]">
              استانبول رو
              <span className="relative mx-2 inline-block text-gold">
                بی‌دغدغه
                <svg viewBox="0 0 200 12" className="absolute -bottom-2 right-0 w-full" aria-hidden><path d="M2 9C50 3 150 3 198 9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
              </span>
              سفر کن
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-8 text-white/80 md:text-lg">
              بلیط جاذبه‌ها، تور کشتی بسفر، هتل و اجاره خودرو در استانبول؛ با قیمت شفاف تومانی، پرداخت کارت به کارت و پشتیبانی فارسی‌زبان ۲۴ ساعته.
            </p>
          </div>
          <div className="animate-fade-up mt-8 [animation-delay:120ms]">
            <HeroSearch />
          </div>
          <dl className="animate-fade-up mt-8 flex flex-wrap gap-x-8 gap-y-3 text-white [animation-delay:220ms]">
            {[
              ["+۱۲,۰۰۰", "مسافر راضی"],
              ["۴.۸ از ۵", "امتیاز کاربران"],
              ["۲۴/۷", "پشتیبانی فارسی"],
            ].map(([v, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <dt className="text-xl font-black">{v}</dt>
                <dd className="text-sm text-white/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── Services ───────── */}
      <section className="container-x relative z-10 -mt-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {services.map((s) => (
            <Link key={s.href} href={s.href} className="group relative isolate flex h-36 flex-col justify-end overflow-hidden rounded-3xl p-4 text-white shadow-card md:h-44 md:p-5">
              <Image src={unsplash(s.img, 600)} alt="" fill sizes="(max-width:768px) 50vw, 25vw" className="-z-10 object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <h2 className="text-base font-black md:text-lg">{s.title}</h2>
              <p className="mt-0.5 flex items-center justify-between text-xs text-white/80">
                {s.sub}
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Categories ───────── */}
      <section className="container-x mt-12">
        <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:justify-center md:px-0">
          {categories.map((c) => (
            <Link key={c.slug} href={`/activities?category=${c.slug}`} className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-2.5 text-sm font-bold shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand">
              <CatIcon name={c.icon} className="h-4 w-4 text-brand" />
              {c.title}
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Popular activities ───────── */}
      <section className="container-x mt-14">
        <SectionHeader eyebrow="محبوب‌ترین‌ها" title="پرطرفدارترین تفریحات استانبول" subtitle="انتخاب بیش از ۱۲ هزار مسافر ایرانی" href="/activities" />
        <Rail>
          {popularActivities.slice(0, 4).map((p, i) => (
            <ProductCard key={p.id} p={p} priority={i < 2} />
          ))}
        </Rail>
      </section>

      {/* ───────── Special offers ───────── */}
      <section className="mt-16 bg-gradient-to-b from-accent-soft/70 to-transparent py-14">
        <div className="container-x">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30"><BadgePercent className="h-6 w-6" /></span>
              <div>
                <h2 className="text-xl font-black md:text-[26px]">پیشنهادهای ویژه این هفته</h2>
                <p className="mt-1 text-sm text-muted">قیمت‌ها روزانه به‌روزرسانی می‌شوند؛ ظرفیت محدود</p>
              </div>
            </div>
            <Link href="/activities?sort=cheap" className="text-sm font-bold text-accent">همه تخفیف‌ها ←</Link>
          </div>
          <Rail>
            {offers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </Rail>
        </div>
      </section>

      {/* ───────── Tours ───────── */}
      <section className="container-x mt-12">
        <SectionHeader eyebrow="تورهای گروهی و انفرادی" title="تور استانبول از تهران" subtitle="پرواز، هتل، ترانسفر و راهنمای فارسی‌زبان در یک پکیج" href="/tours" />
        <div className="grid gap-5 lg:grid-cols-2">
          {tours.slice(0, 2).map((p) => (
            <TourCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* ───────── Car banner ───────── */}
      <section className="container-x mt-16">
        <div className="relative isolate grid overflow-hidden rounded-[32px] bg-navy text-white md:grid-cols-2">
          <div className="absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-brand/40 blur-3xl" />
          <div className="p-8 md:p-12">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">اجاره خودرو در استانبول</span>
            <h2 className="mt-4 text-2xl font-black leading-[1.5] md:text-[32px]">خودرو رو تحویل بگیر،<br />استانبول رو آزادانه بگرد</h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-white/70">تحویل در فرودگاه یا درب هتل، بیمه کامل، کیلومتر نامحدود و امکان اجاره با راننده فارسی‌زبان.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href="/car-rental" variant="accent" size="lg">مشاهده خودروها</LinkButton>
              <span className="inline-flex items-center gap-2 text-sm text-white/70">روزانه از <b className="text-lg text-white">{toFa(Math.min(...cars.map((c) => c.price)))}</b> تومان</span>
            </div>
          </div>
          <div className="relative min-h-[240px]">
            <Image src={unsplash(IMG.bmwM5, 1200)} alt="اجاره خودرو در استانبول" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-navy md:to-navy/0 md:bg-gradient-to-l md:from-transparent md:via-transparent" />
          </div>
        </div>
      </section>

      {/* ───────── Hotels ───────── */}
      <section className="container-x mt-16">
        <SectionHeader eyebrow="اقامت" title="هتل‌های منتخب استانبول" subtitle="بهترین موقعیت‌ها در سلطان احمد، تکسیم و بشیکتاش" href="/hotels" />
        <Rail>
          {hotels.slice(0, 4).map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </Rail>
      </section>

      {/* ───────── How it works ───────── */}
      <section className="container-x mt-20">
        <div className="text-center">
          <p className="text-xs font-bold text-accent">خرید در ۴ قدم ساده</p>
          <h2 className="mt-1.5 text-xl font-black md:text-[26px]">رزرو با پرداخت کارت به کارت، به همین راحتی</h2>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: MousePointerClick, t: "انتخاب و رزرو", d: "تفریح، تور یا خودرو را انتخاب و تاریخ را مشخص کنید." },
            { icon: CreditCard, t: "کارت به کارت", d: "مبلغ را به شماره کارت نمایش داده شده واریز کنید." },
            { icon: Wallet, t: "ثبت رسید", d: "شماره پیگیری و تصویر رسید را در صفحه سفارش ثبت کنید." },
            { icon: Ticket, t: "دریافت واچر", d: "پس از تایید، بلیط در پنل و واتساپ شما ارسال می‌شود." },
          ].map((s, i) => (
            <li key={s.t} className="relative rounded-3xl border border-line bg-surface p-6 shadow-card">
              <span className="absolute left-5 top-5 text-4xl font-black text-line">{toFa(i + 1)}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-brand"><s.icon className="h-6 w-6" /></span>
              <h3 className="mt-4 font-extrabold">{s.t}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Reviews ───────── */}
      <section className="mt-20 bg-surface py-16">
        <div className="container-x grid gap-10 grid-cols-1 lg:grid-cols-[320px_1fr]">
          <div>
            <p className="text-xs font-bold text-accent">نظرات مسافران</p>
            <h2 className="mt-1.5 text-xl font-black md:text-[26px]">مسافران ما چه می‌گویند؟</h2>
            <div className="mt-6 rounded-3xl bg-bg p-6">
              <div className="flex items-baseline gap-2">
                <b className="text-5xl font-black">۴.۸</b>
                <span className="text-muted">از ۵</span>
              </div>
              <Stars value={4.8} />
              <p className="mt-2 text-sm text-muted">بر اساس {toFa(2140)} نظر ثبت شده</p>
              {[
                [5, 82],
                [4, 13],
                [3, 3],
                [2, 1],
                [1, 1],
              ].map(([s, pct]) => (
                <div key={s} className="mt-2 flex items-center gap-2 text-xs">
                  <span className="w-3 text-muted">{toFa(s)}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-gold" style={{ width: `${pct}%` }} /></span>
                  <span className="w-8 text-left text-muted">{toFa(pct)}٪</span>
                </div>
              ))}
            </div>
          </div>
          <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-2 md:px-0">
            {reviews.slice(0, 4).map((r) => (
              <figure key={r.id} className="w-[80vw] max-w-sm shrink-0 snap-start rounded-3xl border border-line bg-bg p-6 md:w-auto md:max-w-none">
                <Stars value={r.rating} />
                <blockquote className="mt-3 text-sm leading-7">{r.body}</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-soft font-black text-brand">{r.name[0]}</span>
                  <span className="text-sm font-bold">{r.name}<span className="block text-xs font-normal text-muted">مسافر تأیید شده</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Magazine ───────── */}
      <section className="container-x mt-16">
        <SectionHeader eyebrow="مجله بریم استانبول" title="قبل از سفر بخوانید" href="/mag" />
        <div className="grid gap-5 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>

      {/* ───────── Trust + FAQ ───────── */}
      <section className="container-x mt-20 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-xl font-black md:text-[26px]">چرا بریم استانبول؟</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              { icon: BadgePercent, t: "تضمین بهترین قیمت", d: "قیمت‌ها مستقیم از تأمین‌کننده و بدون واسطه" },
              { icon: Zap, t: "صدور فوری واچر", d: "بیشتر بلیط‌ها کمتر از یک ساعت صادر می‌شوند" },
              { icon: Headphones, t: "پشتیبانی واقعی ۲۴ ساعته", d: "تیم فارسی‌زبان در تهران و استانبول" },
              { icon: ShieldCheck, t: "استرداد آسان", d: "لغو رایگان تا ۴۸ ساعت قبل در اکثر تفریحات" },
            ].map((f) => (
              <div key={f.t} className="flex gap-3 rounded-3xl border border-line bg-surface p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand"><f.icon className="h-5 w-5" /></span>
                <div>
                  <h3 className="text-sm font-extrabold">{f.t}</h3>
                  <p className="mt-1 text-xs leading-6 text-muted">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-6 text-xl font-black md:text-[26px]">سوالات پرتکرار</h2>
          <FaqList items={faqs.slice(0, 4)} />
        </div>
      </section>

      {/* ───────── SEO text ───────── */}
      <section className="container-x mt-16">
        <div className="prose-fa rounded-3xl border border-line bg-surface p-6 md:p-10">
          <h2>رزرو آنلاین تفریحات و تور استانبول</h2>
          <p>
            استانبول، شهری میان دو قاره، هر سال میزبان صدها هزار مسافر ایرانی است. بریم استانبول با هدف ساده‌تر کردن این سفر، امکان خرید آنلاین بلیط جاذبه‌هایی مانند ایاصوفیه، کاخ توپکاپی، برج گالاتا و تور کشتی بسفر را با قیمت تومانی فراهم کرده است.
          </p>
          <p>
            علاوه بر تفریحات، می‌توانید تور استانبول از تهران، رزرو هتل در مناطق محبوب و اجاره خودرو با یا بدون راننده را نیز انجام دهید. پرداخت به صورت کارت به کارت انجام می‌شود و پس از تأیید، واچر سفر شما صادر خواهد شد.
          </p>
        </div>
      </section>
    </>
  );
}
