import type { Metadata } from "next";
import { getBankCards } from "@/lib/data";
import { OrderView } from "./OrderView";

export const metadata: Metadata = { title: "پرداخت و پیگیری سفارش", robots: { index: false } };

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const cards = await getBankCards();
  return (
    <div className="container-x pt-6">
      <OrderView code={code} cards={cards} />
    </div>
  );
}
