"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, CreditCard, ExternalLink, FileText, FolderTree, HelpCircle, LayoutDashboard, LogOut, Menu, MessageSquare, Package, Settings, ShoppingBag, Users, X } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { store, useStore } from "@/lib/client-store";
import { useAdmin } from "@/lib/admin-store";
import { cn, toFa } from "@/lib/utils";
import { Toaster } from "./toast";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const user = useStore((s) => s.user);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const pendingOrders = useAdmin((d) => d.orders.filter((o) => o.status === "awaiting_review").length);
  const pendingReviews = useAdmin((d) => d.reviews.filter((r) => !r.approved).length);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const u = store.get().user;
    if (!u || u.role !== "admin") router.replace("/login?next=/admin");
  }, [user, router]);

  if (!user || user.role !== "admin") return <div className="grid min-h-dvh place-items-center text-sm text-muted">در حال بررسی دسترسی…</div>;

  const groups = [
    {
      title: "اصلی",
      items: [
        { href: "/admin", label: "داشبورد", icon: LayoutDashboard },
        { href: "/admin/orders", label: "سفارش‌ها", icon: ShoppingBag, badge: pendingOrders },
        { href: "/admin/users", label: "کاربران", icon: Users },
      ],
    },
    {
      title: "محتوا",
      items: [
        { href: "/admin/products", label: "محصولات و خدمات", icon: Package },
        { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: FolderTree },
        { href: "/admin/reviews", label: "نظرات", icon: MessageSquare, badge: pendingReviews },
        { href: "/admin/posts", label: "مجله", icon: FileText },
        { href: "/admin/faqs", label: "سوالات متداول", icon: HelpCircle },
      ],
    },
    {
      title: "تنظیمات",
      items: [
        { href: "/admin/cards", label: "کارت‌های بانکی", icon: CreditCard },
        { href: "/admin/settings", label: "تنظیمات سایت", icon: Settings },
      ],
    },
  ];
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));
  const current = groups.flatMap((g) => g.items).find((i) => isActive(i.href));

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/admin" className="flex items-center gap-2.5 px-2">
        <LogoMark />
        <span className="leading-tight"><b className="block text-[15px] font-black text-white">بریم استانبول</b><span className="text-[11px] text-white/50">پنل مدیریت</span></span>
      </Link>
      <nav className="mt-8 flex-1 space-y-6 overflow-y-auto no-scrollbar">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="mb-2 px-3 text-[11px] font-bold text-white/35">{g.title}</p>
            <ul className="space-y-1">
              {g.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition", isActive(i.href) ? "bg-white text-navy shadow-lg" : "text-white/70 hover:bg-white/5 hover:text-white")}>
                    <i.icon className={cn("h-[18px] w-[18px]", isActive(i.href) && "text-brand")} />
                    {i.label}
                    {!!i.badge && <span className="mr-auto rounded-full bg-accent px-2 py-0.5 text-[11px] font-black text-white">{toFa(i.badge)}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="mt-4 rounded-2xl bg-white/5 p-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-strong font-black text-white">{user.name[0]}</span>
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-white">{user.name}</p><p className="text-[11px] text-white/50">مدیر کل</p></div>
          <button onClick={() => { store.logout(); router.push("/"); }} className="grid h-9 w-9 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white" aria-label="خروج"><LogOut className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-bg">
      <aside className="fixed inset-y-0 right-0 z-40 hidden w-[264px] bg-navy p-4 lg:block">{sidebar}</aside>
      <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "visible" : "invisible")}>
        <div className={cn("absolute inset-0 bg-black/50 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
        <aside className={cn("absolute inset-y-0 right-0 w-[280px] bg-navy p-4 transition-transform", open ? "translate-x-0" : "translate-x-full")}>
          <button onClick={() => setOpen(false)} className="absolute left-3 top-4 grid h-9 w-9 place-items-center rounded-lg text-white/70" aria-label="بستن"><X className="h-5 w-5" /></button>
          {sidebar}
        </aside>
      </div>
      <div className="lg:pr-[264px]">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-surface/85 px-4 backdrop-blur-xl md:px-8">
          <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl hover:bg-surface-2 lg:hidden" aria-label="منو"><Menu className="h-5 w-5" /></button>
          <p className="text-sm font-bold text-muted">{current?.label ?? "پنل مدیریت"}</p>
          <div className="mr-auto flex items-center gap-1">
            <Link href="/" target="_blank" className="hidden h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-muted hover:bg-surface-2 hover:text-fg sm:inline-flex"><ExternalLink className="h-4 w-4" />مشاهده سایت</Link>
            <Link href="/admin/orders?status=awaiting_review" className="relative grid h-10 w-10 place-items-center rounded-xl hover:bg-surface-2" aria-label="اعلان‌ها">
              <Bell className="h-5 w-5" />
              {pendingOrders > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent" />}
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] p-4 md:p-8">{children}</main>
      </div>
      <Toaster />
    </div>
  );
}
