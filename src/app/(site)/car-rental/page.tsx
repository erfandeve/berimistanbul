import type { Metadata } from "next";
import { getProducts } from "@/lib/data";
import { ListingPage } from "@/components/site/ListingPage";

export const metadata: Metadata = {
  title: "اجاره خودرو در استانبول | با راننده و بدون راننده",
  description: "اجاره ماشین در استانبول با تحویل در فرودگاه یا هتل، بیمه کامل و کیلومتر نامحدود. اجاره خودرو با راننده فارسی‌زبان.",
  alternates: { canonical: "/car-rental" },
};

const classes = [
  { value: "economy", label: "اقتصادی" },
  { value: "luxury", label: "لوکس" },
  { value: "sport", label: "اسپرت" },
];

export default async function CarsPage({ searchParams }: { searchParams: Promise<{ sort?: string; class?: string }> }) {
  const { sort, class: cls } = await searchParams;
  const items = await getProducts({ type: "car", sort, category: cls });
  return (
    <ListingPage
      type="car"
      title="اجاره خودرو در استانبول"
      intro="تحویل در فرودگاه استانبول، صبیحه یا درب هتل. بیمه بدنه و شخص ثالث، کیلومتر نامحدود و پشتیبانی ۲۴ ساعته. قیمت‌ها برای هر روز است."
      items={items}
      filters={classes}
      activeFilter={cls}
      filterParam="class"
      seoText={
        <>
          <h2>مدارک لازم برای اجاره خودرو در استانبول</h2>
          <p>پاسپورت معتبر، گواهینامه بین‌المللی یا گواهینامه ایرانی به همراه ترجمه رسمی و پرداخت ودیعه هنگام تحویل خودرو. ودیعه پس از بازگرداندن خودرو مسترد می‌شود.</p>
        </>
      }
    />
  );
}
