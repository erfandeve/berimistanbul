"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "@/lib/client-store";
import { ProductCard } from "@/components/site/ProductCard";

export function SavedList({ all }: { all: Product[] }) {
  const saved = useStore((s) => s.saved);
  const items = all.filter((p) => saved.includes(p.id));
  if (!items.length)
    return (
      <div className="mt-8 flex flex-col items-center rounded-[28px] border border-dashed border-line bg-surface p-12 text-center">
        <Heart className="h-12 w-12 text-accent/60" />
        <p className="mt-3 font-bold">هنوز چیزی ذخیره نکرده‌اید</p>
        <p className="mt-1 text-sm text-muted">روی آیکون قلب هر کارت بزنید تا اینجا نمایش داده شود.</p>
        <Link href="/activities" className="mt-4 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white">گشت در تفریحات</Link>
      </div>
    );
  return (
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p) => <ProductCard key={p.id} p={p} className="w-auto max-w-none" />)}
    </div>
  );
}
