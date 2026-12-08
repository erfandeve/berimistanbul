import type { Metadata } from "next";
import { getFaqs } from "@/lib/data";
import { FaqList } from "@/components/site/FaqList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = { title: "سوالات متداول", description: "پاسخ سوالات رایج درباره رزرو، پرداخت کارت به کارت، استرداد و سفر به استانبول.", alternates: { canonical: "/faq" } };

export default async function FaqPage() {
  const faqs = await getFaqs();
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: "سوالات متداول" }]} />
      <div className="mx-auto mt-6 max-w-3xl">
        <h1 className="text-2xl font-black md:text-[32px]">سوالات متداول</h1>
        <p className="mt-2 mb-8 text-sm text-muted">جواب سوالتان را پیدا نکردید؟ در واتساپ از ما بپرسید.</p>
        <FaqList items={faqs} />
      </div>
    </div>
  );
}
