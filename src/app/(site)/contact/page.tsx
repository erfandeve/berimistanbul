import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "تماس با ما", description: "راه‌های ارتباط با پشتیبانی بریم استانبول: تلفن، واتساپ، ایمیل.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const items = [
    { icon: Phone, t: "تلفن پشتیبانی", v: site.phone, href: `tel:${site.phoneHref}`, ltr: true },
    { icon: MessageCircle, t: "واتساپ (۲۴ ساعته)", v: `+${site.whatsapp}`, href: `https://wa.me/${site.whatsapp}`, ltr: true },
    { icon: Mail, t: "ایمیل", v: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, t: "آدرس", v: site.address },
  ];
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: "تماس با ما" }]} />
      <h1 className="mt-5 text-2xl font-black md:text-[32px]">با ما در تماس باشید</h1>
      <p className="mt-2 text-sm text-muted">{site.supportHours}</p>
      <div className="mt-8 grid gap-6 grid-cols-1 lg:grid-cols-[380px_1fr]">
        <ul className="space-y-3">
          {items.map((i) => (
            <li key={i.t} className="flex items-center gap-4 rounded-3xl border border-line bg-surface p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand"><i.icon className="h-5 w-5" /></span>
              <div className="min-w-0"><p className="text-xs text-muted">{i.t}</p>{i.href ? <a href={i.href} className={`font-bold hover:text-brand ${i.ltr ? "ltr" : ""}`}>{i.v}</a> : <p className="text-sm font-bold leading-6">{i.v}</p>}</div>
            </li>
          ))}
        </ul>
        <ContactForm />
      </div>
    </div>
  );
}
