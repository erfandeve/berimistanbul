"use client";
import { RotateCcw, Save } from "lucide-react";
import { admin, useAdmin } from "@/lib/admin-store";
import { Card, PageHeader } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/forms/Field";
import { toast } from "@/components/admin/toast";

export default function SettingsPage() {
  const s = useAdmin((d) => d.settings);
  return (
    <form
      key={JSON.stringify(s)}
      onSubmit={(e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        admin.saveSettings({ ...f, paymentMinutes: Number(f.paymentMinutes), tourDepositPercent: Number(f.tourDepositPercent) });
        toast("تنظیمات ذخیره شد");
      }}
    >
      <PageHeader
        title="تنظیمات سایت"
        actions={
          <>
            <button type="button" onClick={() => { if (confirm("همه داده‌های نمایشی به حالت اولیه برگردد؟")) { admin.reset(); toast("داده‌ها بازنشانی شد"); } }} className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-4 text-sm font-bold text-muted hover:text-danger"><RotateCcw className="h-4 w-4" />بازنشانی داده‌ها</button>
            <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white"><Save className="h-4 w-4" />ذخیره تنظیمات</button>
          </>
        }
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="اطلاعات عمومی">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="نام سایت"><Input name="name" defaultValue={s.name} /></Field>
            <Field label="نام انگلیسی"><Input name="nameEn" defaultValue={s.nameEn} dir="ltr" /></Field>
            <Field label="شعار" className="md:col-span-2"><Input name="tagline" defaultValue={s.tagline} /></Field>
            <Field label="نوار اطلاع‌رسانی صفحه اصلی" className="md:col-span-2"><Input name="announcement" defaultValue={s.announcement} /></Field>
          </div>
        </Card>
        <Card title="اطلاعات تماس">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="تلفن"><Input name="phone" defaultValue={s.phone} dir="ltr" /></Field>
            <Field label="واتساپ (بدون +)"><Input name="whatsapp" defaultValue={s.whatsapp} dir="ltr" /></Field>
            <Field label="اینستاگرام"><Input name="instagram" defaultValue={s.instagram} dir="ltr" /></Field>
            <Field label="تلگرام"><Input name="telegram" defaultValue={s.telegram} dir="ltr" /></Field>
            <Field label="ایمیل" className="md:col-span-2"><Input name="email" defaultValue={s.email} dir="ltr" /></Field>
            <Field label="آدرس" className="md:col-span-2"><Input name="address" defaultValue={s.address} /></Field>
            <Field label="ساعات پشتیبانی" className="md:col-span-2"><Input name="supportHours" defaultValue={s.supportHours} /></Field>
          </div>
        </Card>
        <Card title="پرداخت">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="مهلت پرداخت سفارش (دقیقه)"><Input name="paymentMinutes" type="number" defaultValue={s.paymentMinutes} /></Field>
            <Field label="درصد پیش‌پرداخت تور"><Input name="tourDepositPercent" type="number" defaultValue={s.tourDepositPercent} /></Field>
          </div>
        </Card>
        <Card title="سئو پیش‌فرض">
          <div className="grid gap-4">
            <Field label="عنوان صفحه اصلی" hint={`${s.seoTitle.length} کاراکتر`}><Input name="seoTitle" defaultValue={s.seoTitle} /></Field>
            <Field label="توضیحات متا صفحه اصلی"><Textarea name="seoDescription" rows={3} defaultValue={s.seoDescription} /></Field>
          </div>
        </Card>
      </div>
    </form>
  );
}
