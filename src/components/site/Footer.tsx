import Link from "next/link";
import { Mail, MapPin, Phone, Send, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/site";

const cols = [
  {
    title: "خدمات",
    links: [
      { href: "/activities", label: "بلیط جاذبه‌های استانبول" },
      { href: "/tours", label: "تور استانبول از تهران" },
      { href: "/hotels", label: "رزرو هتل استانبول" },
      { href: "/car-rental", label: "اجاره خودرو در استانبول" },
      { href: "/activities?category=cruise", label: "تور کشتی بسفر" },
    ],
  },
  {
    title: "دسترسی سریع",
    links: [
      { href: "/activities/cappadocia-balloon", label: "بالون کاپادوکیا" },
      { href: "/activities/turkish-hammam", label: "حمام ترکی" },
      { href: "/tours/istanbul-nowruz-tour", label: "تور نوروزی استانبول" },
      { href: "/mag", label: "مجله سفر" },
    ],
  },
  {
    title: "پشتیبانی",
    links: [
      { href: "/about", label: "درباره ما" },
      { href: "/faq", label: "سوالات متداول" },
      { href: "/rules", label: "قوانین و شرایط استرداد" },
      { href: "/contact", label: "تماس با ما" },
      { href: "/account", label: "پیگیری سفارش" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-navy pb-24 text-white/80 md:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            بریم استانبول، همراه فارسی‌زبان شما در سفر به استانبول؛ رزرو آنلاین تفریحات، تور، هتل و خودرو با بهترین قیمت و پشتیبانی واقعی.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-brand" /><a href={`tel:${site.phoneHref}`} className="ltr hover:text-white">{site.phone}</a></li>
            <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-brand" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li className="flex items-start gap-2.5"><MapPin className="mt-1 h-4 w-4 shrink-0 text-brand" />{site.address}</li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-sm font-black text-white">{c.title}</h3>
            <ul className="space-y-3 text-sm">
              {c.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="transition hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/50 md:flex-row">
          <p>© ۱۴۰۵ بریم استانبول — تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-brand" />پرداخت امن کارت به کارت</span>
            <a href={`https://instagram.com/${site.instagram}`} aria-label="اینستاگرام" className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 hover:bg-white/10"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg></a>
            <a href={`https://t.me/${site.telegram}`} aria-label="تلگرام" className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 hover:bg-white/10"><Send className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
