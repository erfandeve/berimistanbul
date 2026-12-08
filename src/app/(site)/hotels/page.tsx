import type { Metadata } from "next";
import { getProducts } from "@/lib/data";
import { ListingPage } from "@/components/site/ListingPage";

export const metadata: Metadata = {
  title: "رزرو هتل در استانبول با بهترین قیمت",
  description: "رزرو هتل‌های ۳، ۴ و ۵ ستاره استانبول در سلطان احمد، تکسیم، شیشلی و بشیکتاش با پرداخت تومانی و تأیید فوری.",
  alternates: { canonical: "/hotels" },
};

const areas = ["سلطان احمد", "تکسیم", "بشیکتاش", "شیشلی", "گالاتا"];

export default async function HotelsPage({ searchParams }: { searchParams: Promise<{ sort?: string; area?: string }> }) {
  const { sort, area } = await searchParams;
  let items = await getProducts({ type: "hotel", sort });
  if (area) items = items.filter((h) => h.hotel?.area === area);
  return (
    <ListingPage
      type="hotel"
      title="هتل‌های استانبول"
      intro="هتل‌های منتخب در بهترین مناطق استانبول؛ قیمت‌ها برای هر شب و شامل صبحانه است."
      items={items}
      filters={areas.map((a) => ({ value: a, label: a }))}
      activeFilter={area}
      filterParam="area"
    />
  );
}
