import Image from "next/image";
import { Logo } from "@/components/ui/Logo";
import { unsplash } from "@/lib/utils";
import { IMG } from "@/lib/mock/products";
import { ShieldCheck, Ticket, Headphones } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-[1fr_minmax(0,560px)]">
      <div className="relative hidden overflow-hidden lg:block">
        <Image src={unsplash(IMG.galata, 1600)} alt="" fill priority sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-navy/10" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <h2 className="text-3xl font-black leading-[1.5]">سفر بعدی‌ات به استانبول،<br />فقط چند کلیک فاصله داره</h2>
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            <li className="flex items-center gap-2"><Ticket className="h-5 w-5 text-gold" />پیگیری سفارش‌ها و دریافت واچر در یک جا</li>
            <li className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-gold" />پرداخت امن کارت به کارت</li>
            <li className="flex items-center gap-2"><Headphones className="h-5 w-5 text-gold" />پشتیبانی فارسی‌زبان ۲۴ ساعته</li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col bg-surface px-5 py-8 md:px-12">
        <Logo />
        <div className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-sm py-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
