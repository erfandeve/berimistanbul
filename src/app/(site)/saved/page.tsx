import type { Metadata } from "next";
import { getProducts } from "@/lib/data";
import { SavedList } from "./SavedList";

export const metadata: Metadata = { title: "ذخیره‌های من", robots: { index: false } };

export default async function SavedPage() {
  const all = await getProducts();
  return (
    <div className="container-x pt-8">
      <h1 className="text-2xl font-black">ذخیره‌های من</h1>
      <p className="mt-1 text-sm text-muted">مواردی که برای بعد نگه داشته‌اید.</p>
      <SavedList all={all} />
    </div>
  );
}
