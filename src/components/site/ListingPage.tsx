import Link from "next/link";
import { Suspense } from "react";
import { SearchX } from "lucide-react";
import type { Category, Product, ProductType } from "@/lib/types";
import { typeMeta } from "@/lib/catalog";
import { cn, toFa } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CatIcon } from "@/components/ui/CatIcon";
import { ProductCard } from "./ProductCard";
import { TourCard } from "./TourCard";
import { SortSelect } from "./SortSelect";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";
import { productUrl } from "@/lib/catalog";

export function ListingPage({
  type,
  title,
  intro,
  items,
  categories,
  activeCategory,
  filters,
  activeFilter,
  filterParam = "category",
  seoText,
}: {
  type: ProductType;
  title: string;
  intro: string;
  items: Product[];
  categories?: Category[];
  activeCategory?: string;
  filters?: { value: string; label: string }[];
  activeFilter?: string;
  filterParam?: string;
  seoText?: React.ReactNode;
}) {
  const path = typeMeta[type].path;
  const chips = categories?.map((c) => ({ value: c.slug, label: c.title, icon: c.icon })) ?? filters?.map((f) => ({ ...f, icon: "" })) ?? [];
  const active = activeCategory ?? activeFilter;
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: typeMeta[type].plural }]} />
      <header className="mt-5 overflow-hidden rounded-[28px] bg-gradient-to-l from-brand-strong to-brand p-7 text-white md:p-10">
        <h1 className="text-2xl font-black md:text-[34px]">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85 md:text-[15px]">{intro}</p>
      </header>

      {chips.length > 0 && (
        <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0" role="list">
          <Chip href={path} active={!active} label="همه" />
          {chips.map((c) => (
            <Chip key={c.value} href={`${path}?${filterParam}=${c.value}`} active={active === c.value} label={c.label} icon={c.icon} />
          ))}
        </div>
      )}

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted"><b className="text-fg">{toFa(items.length)}</b> مورد یافت شد</p>
        <Suspense><SortSelect /></Suspense>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-line bg-surface p-12 text-center">
          <SearchX className="h-10 w-10 text-muted" />
          <p className="mt-3 font-bold">موردی پیدا نشد</p>
          <Link href={path} className="mt-2 text-sm font-bold text-brand">مشاهده همه</Link>
        </div>
      ) : type === "tour" ? (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">{items.map((p) => <TourCard key={p.id} p={p} />)}</div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} className="w-auto max-w-none" />)}
        </div>
      )}

      {seoText && <section className="prose-fa mt-14 rounded-3xl border border-line bg-surface p-6 md:p-10">{seoText}</section>}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: new URL(productUrl(p), site.url).toString(), name: p.title })),
        }}
      />
    </div>
  );
}

function Chip({ href, active, label, icon }: { href: string; active: boolean; label: string; icon?: string }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-bold transition",
        active ? "border-brand bg-brand text-white" : "border-line bg-surface hover:border-brand/40 hover:text-brand",
      )}
    >
      {icon && <CatIcon name={icon} className="h-4 w-4" />}
      {label}
    </Link>
  );
}
