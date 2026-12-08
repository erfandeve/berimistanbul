"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, X, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { UserMenu } from "./UserMenu";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export const navItems = [
  { href: "/activities", label: "تفریحات و بلیط" },
  { href: "/tours", label: "تورها" },
  { href: "/hotels", label: "هتل‌ها" },
  { href: "/car-rental", label: "اجاره خودرو" },
  { href: "/mag", label: "مجله سفر" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 border-b transition-colors", scrolled ? "border-line bg-surface/85 backdrop-blur-xl" : "border-transparent bg-surface")}>
      <div className="hidden border-b border-line bg-surface-2/60 md:block">
        <div className="container-x flex h-9 items-center justify-between text-xs text-muted">
          <span>{site.supportHours}</span>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-brand">درباره ما</Link>
            <Link href="/faq" className="hover:text-brand">سوالات متداول</Link>
            <Link href="/contact" className="hover:text-brand">تماس با ما</Link>
            <a href={`tel:${site.phoneHref}`} className="inline-flex items-center gap-1 font-bold text-fg ltr"><Phone className="h-3.5 w-3.5" />{site.phone}</a>
          </div>
        </div>
      </div>
      <div className="container-x flex h-16 items-center gap-4 md:h-[72px]">
        <button className="grid h-10 w-10 place-items-center rounded-xl hover:bg-surface-2 lg:hidden" onClick={() => setOpen(true)} aria-label="منو">
          <Menu className="h-5 w-5" />
        </button>
        <Logo />
        <nav className="mr-6 hidden items-center gap-1 lg:flex" aria-label="منوی اصلی">
          {navItems.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "rounded-xl px-3.5 py-2 text-sm font-bold transition",
                pathname.startsWith(n.href) ? "bg-brand-soft text-brand-strong" : "text-fg/80 hover:bg-surface-2 hover:text-fg",
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="mr-auto flex items-center gap-1.5">
          <form
            role="search"
            className="relative hidden xl:block"
            onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q)}`); }}
          >
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجو در استانبول…" aria-label="جستجو" className="h-10 w-56 rounded-xl border border-line bg-surface-2 pr-9 pl-3 text-sm outline-none transition focus:w-64 focus:border-brand focus:bg-surface" />
          </form>
          <Link href="/search" className="grid h-10 w-10 place-items-center rounded-xl hover:bg-surface-2 xl:hidden" aria-label="جستجو"><Search className="h-5 w-5" /></Link>
          <Link href="/saved" className="hidden h-10 w-10 place-items-center rounded-xl hover:bg-surface-2 sm:grid" aria-label="ذخیره‌ها"><Heart className="h-5 w-5" /></Link>
          <ThemeToggle />
          <div className="hidden sm:block"><UserMenu /></div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "visible" : "invisible")} aria-hidden={!open}>
        <div className={cn("absolute inset-0 bg-black/40 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
        <aside className={cn("absolute inset-y-0 right-0 flex w-[84%] max-w-sm flex-col bg-surface p-5 shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "translate-x-full")}>
          <div className="mb-6 flex items-center justify-between">
            <Logo />
            <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl hover:bg-surface-2" aria-label="بستن"><X className="h-5 w-5" /></button>
          </div>
          <div className="mb-4"><UserMenu /></div>
          <nav className="flex flex-col gap-1">
            {[...navItems, { href: "/saved", label: "ذخیره‌ها" }, { href: "/about", label: "درباره ما" }, { href: "/faq", label: "سوالات متداول" }, { href: "/contact", label: "تماس با ما" }].map((n) => (
              <Link key={n.href} href={n.href} className={cn("rounded-xl px-4 py-3 text-[15px] font-bold", pathname.startsWith(n.href) ? "bg-brand-soft text-brand-strong" : "hover:bg-surface-2")}>{n.label}</Link>
            ))}
          </nav>
          <a href={`tel:${site.phoneHref}`} className="mt-auto flex items-center justify-center gap-2 rounded-2xl bg-surface-2 p-4 text-sm font-bold"><Phone className="h-4 w-4" /> <span className="ltr">{site.phone}</span></a>
        </aside>
      </div>
    </header>
  );
}
