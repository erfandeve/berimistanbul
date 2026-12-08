import type { Metadata } from "next";
import { Search } from "lucide-react";
import { getProducts } from "@/lib/data";
import { ProductCard } from "@/components/site/ProductCard";
import { toFa } from "@/lib/utils";
import type { ProductType } from "@/lib/types";

export const metadata: Metadata = { title: "جستجو", robots: { index: false, follow: true } };

const typeFromPath: Record<string, ProductType> = { activities: "activity", tours: "tour", hotels: "hotel", "car-rental": "car" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; type?: string }> }) {
  const { q = "", type } = await searchParams;
  const items = q ? await getProducts({ q, type: type ? typeFromPath[type] : undefined }) : [];
  const fallback = q && items.length === 0 ? await getProducts({ q }) : [];
  const shown = items.length ? items : fallback;
  return (
    <div className="container-x pt-8">
      <form action="/search" className="relative mx-auto max-w-2xl">
        <Search className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input name="q" defaultValue={q} autoFocus placeholder="جستجو در تفریحات، تورها، هتل‌ها و خودروها…" className="h-14 w-full rounded-2xl border border-line bg-surface pr-12 pl-28 text-[15px] shadow-card outline-none focus:border-brand" />
        <button className="absolute left-2 top-2 h-10 rounded-xl bg-brand px-5 text-sm font-bold text-white">جستجو</button>
      </form>
      {q && (
        <p className="mt-8 text-sm text-muted">
          {shown.length ? <>{toFa(shown.length)} نتیجه برای «<b className="text-fg">{q}</b>»</> : <>نتیجه‌ای برای «<b className="text-fg">{q}</b>» پیدا نشد.</>}
        </p>
      )}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((p) => <ProductCard key={p.id} p={p} className="w-auto max-w-none" />)}
      </div>
    </div>
  );
}
