"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Heart, LayoutDashboard, LogOut, Package, UserRound } from "lucide-react";
import { store, useStore } from "@/lib/client-store";
import { cn } from "@/lib/utils";

export function AccountShell({ children }: { children: React.ReactNode }) {
  const user = useStore((s) => s.user);
  const pathname = usePathname();
  const router = useRouter();
  const ready = useStore(() => true);

  useEffect(() => {
    if (ready && !store.get().user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [ready, user, pathname, router]);

  if (!user) return <div className="container-x py-24 text-center text-muted">در حال بارگذاری…</div>;

  const links = [
    { href: "/account", label: "سفارش‌های من", icon: Package },
    { href: "/saved", label: "ذخیره‌ها", icon: Heart },
    { href: "/account/profile", label: "اطلاعات حساب", icon: UserRound },
    ...(user.role === "admin" ? [{ href: "/admin", label: "پنل مدیریت", icon: LayoutDashboard }] : []),
  ];

  return (
    <div className="container-x grid gap-6 pt-8 grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[28px] border border-line bg-surface p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-strong text-lg font-black text-white">{user.name[0]}</span>
            <div className="min-w-0">
              <p className="truncate font-extrabold">{user.name}</p>
              <p className="ltr text-right text-xs text-muted">{user.phone}</p>
            </div>
          </div>
          <nav className="no-scrollbar mt-5 flex gap-1 overflow-x-auto lg:flex-col">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={cn("flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition", pathname === l.href ? "bg-brand-soft text-brand-strong" : "hover:bg-surface-2")}>
                <l.icon className="h-4 w-4" />{l.label}
              </Link>
            ))}
            <button onClick={() => { store.logout(); router.push("/"); }} className="flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold text-danger hover:bg-danger/10">
              <LogOut className="h-4 w-4" />خروج
            </button>
          </nav>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
