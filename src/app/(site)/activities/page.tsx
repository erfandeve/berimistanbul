import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/data";
import { ListingPage } from "@/components/site/ListingPage";

type SP = Promise<{ category?: string; sort?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const { category } = await searchParams;
  const cat = (await getCategories()).find((c) => c.slug === category);
  const title = cat ? `${cat.title} در استانبول` : "خرید بلیط تفریحات و جاذبه‌های استانبول";
  return {
    title,
    description: "خرید آنلاین بلیط جاذبه‌های استانبول: تور کشتی بسفر، ایاصوفیه، کاخ توپکاپی، برج گالاتا، حمام ترکی و بالون کاپادوکیا با قیمت تومانی.",
    alternates: { canonical: cat ? `/activities?category=${cat.slug}` : "/activities" },
  };
}

export default async function ActivitiesPage({ searchParams }: { searchParams: SP }) {
  const { category, sort } = await searchParams;
  const [items, categories] = await Promise.all([getProducts({ type: "activity", category, sort }), getCategories()]);
  const cat = categories.find((c) => c.slug === category);
  return (
    <ListingPage
      type="activity"
      title={cat ? `${cat.title} در استانبول` : "تفریحات و جاذبه‌های استانبول"}
      intro={cat?.description ?? "بلیط جاذبه‌ها و تفریحات استانبول را بدون معطلی در صف، با قیمت تومانی و پشتیبانی فارسی‌زبان رزرو کنید. واچر بلافاصله پس از تأیید پرداخت ارسال می‌شود."}
      items={items}
      categories={categories}
      activeCategory={category}
      seoText={
        <>
          <h2>بهترین تفریحات استانبول کدام‌اند؟</h2>
          <p>تور کشتی بسفر، بازدید از ایاصوفیه و کاخ توپکاپی، برج گالاتا و حمام ترکی از محبوب‌ترین تفریحات استانبول هستند. برای تجربه‌ای متفاوت، تور یک روزه کاپادوکیا و پرواز با بالون را از دست ندهید.</p>
        </>
      }
    />
  );
}
