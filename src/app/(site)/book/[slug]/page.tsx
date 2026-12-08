import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/data";
import { CheckoutForm } from "./CheckoutForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { productUrl, typeMeta } from "@/lib/catalog";

export const metadata: Metadata = { title: "تکمیل رزرو", robots: { index: false } };

export default async function BookPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | undefined>> }) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const p = await getProductBySlug(slug);
  if (!p) notFound();
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: typeMeta[p.type].plural, href: typeMeta[p.type].path }, { name: p.title, href: productUrl(p) }, { name: "تکمیل رزرو" }]} />
      <CheckoutForm p={p} sp={sp} />
    </div>
  );
}
