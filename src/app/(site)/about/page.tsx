import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { unsplash } from "@/lib/utils";
import { IMG } from "@/lib/mock/products";

export const metadata: Metadata = { title: "درباره ما", description: "بریم استانبول؛ آژانس آنلاین تخصصی سفر به استانبول با پشتیبانی فارسی‌زبان.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: "درباره ما" }]} />
      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-2xl font-black md:text-[34px]">ما عاشق استانبولیم</h1>
          <div className="prose-fa mt-4">
            <p>بریم استانبول توسط تیمی از مسافران و راهنمایان تور ایرانی ساکن استانبول ساخته شده است. هدف ما ساده است: اینکه سفر شما به استانبول بدون دغدغه، با قیمت منصفانه و پشتیبانی واقعی انجام شود.</p>
            <p>ما با تأمین‌کنندگان مستقیم جاذبه‌ها، هتل‌ها و شرکت‌های اجاره خودرو قرارداد داریم و به همین دلیل می‌توانیم قیمت‌ها را به تومان و با پرداخت کارت به کارت ارائه کنیم.</p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {[["+۱۲ هزار", "مسافر"], ["+۵۰", "تفریح و جاذبه"], ["۲۴/۷", "پشتیبانی"]].map(([v, l]) => (
              <div key={l} className="rounded-3xl border border-line bg-surface p-4 text-center"><dt className="text-xl font-black text-brand">{v}</dt><dd className="mt-1 text-xs text-muted">{l}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]"><Image src={unsplash(IMG.istiklal, 1200)} alt="خیابان استقلال استانبول" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" /></div>
      </div>
    </div>
  );
}
