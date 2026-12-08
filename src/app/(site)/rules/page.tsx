import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RichText } from "@/components/site/RichText";

export const metadata: Metadata = { title: "قوانین و شرایط استرداد", alternates: { canonical: "/rules" } };

const text = `## ثبت سفارش
سفارش پس از واریز مبلغ و تأیید کارشناس قطعی می‌شود. مهلت پرداخت هر سفارش ۶۰ دقیقه است.

## پرداخت کارت به کارت
مبلغ را فقط به شماره کارت‌هایی که در صفحه سفارش نمایش داده می‌شود واریز کنید. بریم استانبول مسئولیتی در قبال واریز به حساب‌های دیگر ندارد.

## لغو و استرداد تفریحات
- لغو تا ۴۸ ساعت قبل: استرداد کامل
- لغو بین ۴۸ تا ۲۴ ساعت قبل: کسر ۵۰٪
- کمتر از ۲۴ ساعت: غیرقابل استرداد

## تورها
پرداخت ۵۰٪ هنگام ثبت‌نام و تسویه تا ۷ روز قبل از پرواز. جریمه کنسلی بر اساس قوانین ایرلاین و هتل محاسبه می‌شود.

## اجاره خودرو
ودیعه هنگام تحویل خودرو دریافت و پس از بازگرداندن سالم خودرو مسترد می‌شود. جرایم رانندگی بر عهده مستأجر است.`;

export default function RulesPage() {
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: "قوانین و شرایط" }]} />
      <div className="mx-auto mt-6 max-w-3xl rounded-[28px] border border-line bg-surface p-6 md:p-10">
        <h1 className="text-2xl font-black">قوانین و شرایط استرداد</h1>
        <RichText text={text} />
      </div>
    </div>
  );
}
