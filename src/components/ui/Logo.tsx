import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-9 w-9", className)} aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12a3ad" />
          <stop offset="1" stopColor="#0a5d6a" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="12" fill="url(#lg)" />
      <path d="M11.5 29.5h17v-3.2a8.5 8.5 0 0 0-17 0z" fill="#fff" />
      <path d="M20 13.2v3.6" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="20" cy="12.2" r="1.3" fill="#f6b73c" />
      <path d="M7.5 29.5V17l1.2-3 1.2 3v12.5zM30.1 29.5V17l1.2-3 1.2 3v12.5z" fill="#fff" opacity=".9" />
      <path d="M6 31.5h28" stroke="#f6b73c" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="بریم استانبول - صفحه اصلی">
      <LogoMark />
      <span className="leading-tight">
        <span className={cn("block text-[17px] font-black tracking-tight", light ? "text-white" : "text-fg")}>بریم استانبول</span>
        <span className={cn("block text-[10px] font-semibold tracking-[0.2em] ltr text-right", light ? "text-white/70" : "text-muted")}>BERIM ISTANBUL</span>
      </span>
    </Link>
  );
}
