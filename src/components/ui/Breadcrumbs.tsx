import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { site } from "@/lib/site";

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  const all = [{ name: "خانه", href: "/" }, ...items];
  return (
    <nav aria-label="مسیر صفحه" className="no-scrollbar overflow-x-auto">
      <ol className="flex items-center gap-1.5 whitespace-nowrap text-xs text-muted">
        {all.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {it.href && i < all.length - 1 ? (
              <Link href={it.href} className="hover:text-brand">{it.name}</Link>
            ) : (
              <span className="font-semibold text-fg" aria-current="page">{it.name}</span>
            )}
            {i < all.length - 1 && <ChevronLeft className="h-3.5 w-3.5 opacity-60" />}
          </li>
        ))}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: it.name,
            ...(it.href ? { item: new URL(it.href, site.url).toString() } : {}),
          })),
        }}
      />
    </nav>
  );
}
