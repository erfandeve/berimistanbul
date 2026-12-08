"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LayoutDashboard, LogOut, Package, User, UserRound, Heart } from "lucide-react";
import { store, useStore } from "@/lib/client-store";

export function UserMenu() {
  const user = useStore((s) => s.user);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);

  if (!user)
    return (
      <Link href="/login" className="inline-flex h-10 items-center gap-2 rounded-xl bg-navy px-4 text-sm font-bold text-white transition hover:opacity-90 dark:bg-brand">
        <UserRound className="h-4 w-4" />
        <span>ورود | ثبت‌نام</span>
      </Link>
    );

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface pl-2.5 pr-1.5 text-sm font-bold hover:border-brand/40" aria-expanded={open}>
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-soft text-brand"><User className="h-4 w-4" /></span>
        <span className="max-w-[110px] truncate">{user.name}</span>
        <ChevronDown className="h-4 w-4 text-muted" />
      </button>
      {open && (
        <div className="animate-fade-up absolute left-0 top-12 z-50 w-56 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-xl">
          {user.role === "admin" && (
            <MenuLink href="/admin" icon={<LayoutDashboard className="h-4 w-4" />}>پنل مدیریت</MenuLink>
          )}
          <MenuLink href="/account" icon={<Package className="h-4 w-4" />}>سفارش‌های من</MenuLink>
          <MenuLink href="/saved" icon={<Heart className="h-4 w-4" />}>ذخیره‌ها</MenuLink>
          <MenuLink href="/account/profile" icon={<User className="h-4 w-4" />}>اطلاعات حساب</MenuLink>
          <button onClick={() => { store.logout(); setOpen(false); }} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-danger hover:bg-danger/10">
            <LogOut className="h-4 w-4" /> خروج
          </button>
        </div>
      )}
    </div>
  );
}

function MenuLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link href={href} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm hover:bg-surface-2">
      <span className="text-muted">{icon}</span>
      {children}
    </Link>
  );
}
