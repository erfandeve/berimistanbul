"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Home, Plane, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/client-store";

export function MobileNav() {
  const pathname = usePathname();
  const user = useStore((s) => s.user);
  const items = [
    { href: "/", label: "خانه", icon: Home },
    { href: "/activities", label: "تفریحات", icon: Compass },
    { href: "/tours", label: "تورها", icon: Plane },
    { href: "/saved", label: "ذخیره‌ها", icon: Heart },
    { href: user ? "/account" : "/login", label: user ? "حساب من" : "ورود", icon: UserRound },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden" aria-label="ناوبری موبایل">
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={label}>
              <Link href={href} className={cn("flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold", active ? "text-brand" : "text-muted")}>
                <Icon className={cn("h-5 w-5", active && "fill-brand/15")} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
