import type { Metadata } from "next";
import { getProducts } from "@/lib/data";
import { ListingPage } from "@/components/site/ListingPage";

export const metadata: Metadata = {
  title: "تور استانبول از تهران | قیمت تور استانبول ۱۴۰۵",
  description: "رزرو تور استانبول از تهران با پرواز مستقیم، هتل با صبحانه، ترانسفر و راهنمای فارسی‌زبان. تور نوروزی استانبول و تور ترکیبی کاپادوکیا.",
  alternates: { canonical: "/tours" },
};

export default async function ToursPage({ searchParams }: { searchParams: Promise<{ sort?: string }> }) {
  const { sort } = await searchParams;
  const items = await getProducts({ type: "tour", sort });
  return (
    <ListingPage
      type="tour"
      title="تور استانبول از تهران"
      intro="پکیج‌های کامل سفر شامل پرواز رفت و برگشت، هتل با صبحانه، ترانسفر فرودگاهی، بیمه و گشت شهری. ۵۰٪ هنگام ثبت‌نام و مابقی تا ۷ روز قبل از پرواز."
      items={items}
      seoText={
        <>
          <h2>قیمت تور استانبول</h2>
          <p>قیمت تور استانبول به تاریخ حرکت، ایرلاین و درجه هتل بستگی دارد. تورهای اقتصادی با هتل ۳ ستاره و تورهای لوکس با هتل‌های ۵ ستاره در شیشلی و بشیکتاش ارائه می‌شوند.</p>
        </>
      }
    />
  );
}
