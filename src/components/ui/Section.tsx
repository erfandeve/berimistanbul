import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeader({ title, subtitle, href, linkText = "مشاهده همه", eyebrow }: { title: string; subtitle?: string; href?: string; linkText?: string; eyebrow?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 md:mb-7">
      <div>
        {eyebrow && <p className="mb-1.5 text-xs font-bold text-accent">{eyebrow}</p>}
        <h2 className="text-xl font-black tracking-tight md:text-[26px]">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="group inline-flex shrink-0 items-center gap-1 text-sm font-bold text-brand hover:text-brand-strong">
          {linkText}
          <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Rail({ children }: { children: ReactNode }) {
  return (
    <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-4">
      {children}
    </div>
  );
}
