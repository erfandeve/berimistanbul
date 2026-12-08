"use client";
import { use } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/admin-store";
import { ProductForm } from "@/components/admin/ProductForm";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const p = useAdmin((d) => d.products.find((x) => x.id === id));
  if (!p) return <p className="text-muted">محصول یافت نشد. <Link href="/admin/products" className="text-brand">بازگشت</Link></p>;
  return <ProductForm key={p.id} initial={p} />;
}
