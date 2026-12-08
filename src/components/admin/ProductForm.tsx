"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, ImagePlus, Link2, Plus, Save, Trash2 } from "lucide-react";
import type { Product, ProductOption, ProductType } from "@/lib/types";
import { admin, uid, useAdmin } from "@/lib/admin-store";
import { productUrl, typeMeta } from "@/lib/catalog";
import { site } from "@/lib/site";
import { cn, slugify, toFa } from "@/lib/utils";
import { Field, Input, Select, Textarea } from "@/components/forms/Field";
import { Card, Toggle } from "./ui";
import { TagInput } from "./TagInput";
import { toast } from "./toast";

const blank = (type: ProductType): Product => ({
  id: uid("p"),
  slug: "",
  type,
  title: "",
  titleEn: "",
  summary: "",
  description: "",
  images: [],
  price: 0,
  rating: 5,
  reviewsCount: 0,
  location: "",
  categories: [],
  badges: [],
  published: false,
  highlights: [],
  includes: [],
  excludes: [],
  options: [{ id: uid("o"), title: type === "car" ? "بدون راننده" : type === "hotel" ? "اتاق دبل" : "بزرگسال", price: 0 }],
  ...(type === "car" ? { car: { seats: 5, transmission: "اتومات" as const, fuel: "بنزین", bags: 2, year: 2025, deposit: 0 } } : {}),
  ...(type === "hotel" ? { hotel: { stars: 4, area: "", checkIn: "۱۴:۰۰", checkOut: "۱۲:۰۰", amenities: [] } } : {}),
  ...(type === "tour" ? { tour: { nights: 4, airline: "", departures: [], transfer: true } } : {}),
  createdAt: new Date().toISOString().slice(0, 10),
});

const tabs = [
  { key: "base", label: "اطلاعات اصلی" },
  { key: "price", label: "قیمت و گزینه‌ها" },
  { key: "media", label: "تصاویر" },
  { key: "details", label: "جزئیات" },
  { key: "seo", label: "سئو" },
] as const;

export function ProductForm({ initial }: { initial?: Product }) {
  const router = useRouter();
  const categories = useAdmin((d) => d.categories);
  const [p, setP] = useState<Product>(initial ?? blank("activity"));
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("base");
  const [imgUrl, setImgUrl] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isNew = !initial;

  const up = (patch: Partial<Product>) => setP((x) => ({ ...x, ...patch }));
  const setOption = (id: string, patch: Partial<ProductOption>) => up({ options: p.options.map((o) => (o.id === id ? { ...o, ...patch } : o)) });
  const moveImg = (i: number, d: -1 | 1) => {
    const arr = [...p.images];
    [arr[i], arr[i + d]] = [arr[i + d], arr[i]];
    up({ images: arr });
  };

  const save = (publish?: boolean) => {
    const errs: Record<string, string> = {};
    if (p.title.trim().length < 3) errs.title = "عنوان را وارد کنید.";
    if (!p.slug.trim()) errs.slug = "نامک (آدرس) الزامی است.";
    if (!p.options.length || p.options.some((o) => !o.title || o.price <= 0)) errs.options = "حداقل یک گزینه با قیمت معتبر لازم است.";
    if (!p.images.length) errs.images = "حداقل یک تصویر اضافه کنید.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setTab(errs.title || errs.slug ? "base" : errs.options ? "price" : "media");
      toast("لطفاً خطاهای فرم را برطرف کنید", "err");
      return;
    }
    const price = Math.min(...p.options.map((o) => o.price));
    admin.upsert("products", { ...p, price, published: publish ?? p.published });
    toast(isNew ? "محصول ساخته شد" : "تغییرات ذخیره شد");
    if (isNew) router.push("/admin/products");
  };

  const seoTitle = p.seoTitle || p.title;
  const seoDesc = p.seoDescription || p.summary;

  return (
    <>
      <Link href="/admin/products" className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-brand"><ArrowRight className="h-4 w-4" />بازگشت به محصولات</Link>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-black md:text-2xl">{isNew ? "افزودن محصول جدید" : p.title}</h1>
          {!isNew && <a href={productUrl(p)} target="_blank" className="ltr mt-1 block text-right text-xs text-brand">{site.url.replace(/^https?:\/\//, "")}{productUrl(p)}</a>}
        </div>
        <div className="flex gap-2">
          <button onClick={() => save(false)} className="h-11 rounded-xl border border-line bg-surface px-5 text-sm font-bold hover:border-brand">ذخیره پیش‌نویس</button>
          <button onClick={() => save(true)} className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white hover:bg-brand-strong"><Save className="h-4 w-4" />{p.published ? "ذخیره" : "ذخیره و انتشار"}</button>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <div className="no-scrollbar mb-5 flex gap-1 overflow-x-auto border-b border-line">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)} className={cn("-mb-px shrink-0 border-b-2 px-4 py-3 text-sm font-bold transition", tab === t.key ? "border-brand text-brand" : "border-transparent text-muted hover:text-fg")}>{t.label}</button>
            ))}
          </div>

          {tab === "base" && (
            <Card>
              <div className="grid gap-4 md:grid-cols-2">
                {isNew && (
                  <Field label="نوع محصول" className="md:col-span-2">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {(Object.keys(typeMeta) as ProductType[]).map((t) => (
                        <button type="button" key={t} onClick={() => setP({ ...blank(t), title: p.title, titleEn: p.titleEn, slug: p.slug, id: p.id })} className={cn("rounded-2xl border p-3 text-sm font-bold transition", p.type === t ? "border-brand bg-brand-soft text-brand-strong" : "border-line hover:border-brand/40")}>{typeMeta[t].label}</button>
                      ))}
                    </div>
                  </Field>
                )}
                <Field label="عنوان فارسی" error={errors.title}><Input value={p.title} onChange={(e) => up({ title: e.target.value })} aria-invalid={!!errors.title} /></Field>
                <Field label="عنوان انگلیسی"><Input dir="ltr" value={p.titleEn} onChange={(e) => up({ titleEn: e.target.value, slug: isNew || !p.slug ? slugify(e.target.value) : p.slug })} /></Field>
                <Field label="نامک (آدرس صفحه)" hint="فقط حروف انگلیسی، عدد و خط تیره" error={errors.slug}><Input dir="ltr" value={p.slug} onChange={(e) => up({ slug: slugify(e.target.value) })} aria-invalid={!!errors.slug} /></Field>
                <Field label="موقعیت / محل"><Input value={p.location} onChange={(e) => up({ location: e.target.value })} placeholder="مثلاً سلطان احمد" /></Field>
                {p.type !== "hotel" && p.type !== "car" && <Field label="مدت زمان"><Input value={p.duration ?? ""} onChange={(e) => up({ duration: e.target.value })} placeholder="۲ ساعت" /></Field>}
                <Field label="برچسب‌های کارت" hint="مثل «پرفروش» یا «ظرفیت محدود»"><TagInput value={p.badges ?? []} onChange={(v) => up({ badges: v })} /></Field>
                <Field label="خلاصه (نمایش در کارت و متا)" className="md:col-span-2" hint={`${toFa(p.summary.length)} کاراکتر`}><Textarea rows={2} value={p.summary} onChange={(e) => up({ summary: e.target.value })} /></Field>
                <Field label="توضیحات کامل" className="md:col-span-2" hint="برای تیتر از ## در ابتدای خط و برای پاراگراف جدید از یک خط خالی استفاده کنید"><Textarea rows={10} value={p.description} onChange={(e) => up({ description: e.target.value })} /></Field>
              </div>
            </Card>
          )}

          {tab === "price" && (
            <div className="space-y-6">
              <Card title="گزینه‌ها و قیمت‌ها" action={<button type="button" onClick={() => up({ options: [...p.options, { id: uid("o"), title: "", price: 0 }] })} className="inline-flex h-9 items-center gap-1 rounded-xl bg-brand-soft px-3 text-xs font-bold text-brand-strong"><Plus className="h-4 w-4" />افزودن گزینه</button>}>
                <p className="mb-4 text-xs text-muted">{p.type === "tour" ? "مثلاً هتل‌های مختلف تور" : p.type === "hotel" ? "انواع اتاق" : p.type === "car" ? "با/بدون راننده" : "بزرگسال، کودک، VIP"} — قیمت به تومان و {typeMeta[p.type].unit}</p>
                <div className="space-y-2.5">
                  {p.options.map((o, i) => (
                    <div key={o.id} className="grid grid-cols-[1fr_150px_40px] gap-2">
                      <Input value={o.title} onChange={(e) => setOption(o.id, { title: e.target.value })} placeholder={`گزینه ${toFa(i + 1)}`} />
                      <Input dir="ltr" inputMode="numeric" value={o.price || ""} onChange={(e) => setOption(o.id, { price: Number(e.target.value.replace(/\D/g, "")) })} placeholder="قیمت" />
                      <button type="button" disabled={p.options.length === 1} onClick={() => up({ options: p.options.filter((x) => x.id !== o.id) })} className="grid h-12 place-items-center rounded-2xl text-muted hover:bg-danger/10 hover:text-danger disabled:opacity-30" aria-label="حذف گزینه"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                </div>
                {errors.options && <p className="mt-2 text-xs font-semibold text-danger">{errors.options}</p>}
              </Card>
              <Card title="تخفیف">
                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="قیمت قبل از تخفیف (اختیاری)" hint="برای نمایش خط‌خورده و درصد تخفیف"><Input dir="ltr" inputMode="numeric" value={p.oldPrice ?? ""} onChange={(e) => up({ oldPrice: Number(e.target.value.replace(/\D/g, "")) || undefined })} /></Field>
                  <div className="flex items-center justify-between rounded-2xl bg-surface-2 p-4"><span className="text-sm font-bold">نمایش در «پیشنهادهای ویژه»</span><Toggle checked={!!p.specialOffer} onChange={(v) => up({ specialOffer: v })} /></div>
                </div>
              </Card>
            </div>
          )}

          {tab === "media" && (
            <Card title="گالری تصاویر">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Link2 className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <Input dir="ltr" value={imgUrl} onChange={(e) => setImgUrl(e.target.value)} placeholder="https://…" className="pr-10" />
                </div>
                <button type="button" onClick={() => { if (imgUrl.startsWith("http")) { up({ images: [...p.images, imgUrl] }); setImgUrl(""); } }} className="h-12 rounded-2xl border border-line px-5 text-sm font-bold hover:border-brand">افزودن لینک</button>
                <label className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white">
                  <ImagePlus className="h-4 w-4" />آپلود
                  <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { const files = [...(e.target.files ?? [])]; up({ images: [...p.images, ...files.map((f) => URL.createObjectURL(f))] }); }} />
                </label>
              </div>
              {errors.images && <p className="mt-2 text-xs font-semibold text-danger">{errors.images}</p>}
              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                {p.images.map((src, i) => (
                  <div key={src + i} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line">
                    <Image src={src} alt="" fill sizes="240px" className="object-cover" unoptimized={src.startsWith("blob:")} />
                    {i === 0 && <span className="absolute right-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">کاور</span>}
                    <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1 bg-gradient-to-t from-black/60 p-2 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
                      <button type="button" disabled={i === 0} onClick={() => moveImg(i, -1)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-navy disabled:opacity-40" aria-label="جلوتر"><ArrowUp className="h-4 w-4" /></button>
                      <button type="button" disabled={i === p.images.length - 1} onClick={() => moveImg(i, 1)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-navy disabled:opacity-40" aria-label="عقب‌تر"><ArrowDown className="h-4 w-4" /></button>
                      <button type="button" onClick={() => up({ images: p.images.filter((_, j) => j !== i) })} className="grid h-8 w-8 place-items-center rounded-lg bg-danger text-white" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
                {!p.images.length && <p className="col-span-full rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">هنوز تصویری اضافه نشده است.</p>}
              </div>
            </Card>
          )}

          {tab === "details" && (
            <div className="space-y-6">
              <Card title="ویژگی‌ها">
                <div className="grid gap-4">
                  <Field label="نکات برجسته (نمایش به صورت چیپ)"><TagInput value={p.highlights} onChange={(v) => up({ highlights: v })} /></Field>
                  <Field label="خدمات شامل"><TagInput value={p.includes ?? []} onChange={(v) => up({ includes: v })} /></Field>
                  <Field label="خدمات غیر شامل"><TagInput value={p.excludes ?? []} onChange={(v) => up({ excludes: v })} /></Field>
                </div>
              </Card>
              {p.car && (
                <Card title="مشخصات خودرو">
                  <div className="grid gap-4 md:grid-cols-3">
                    <Field label="ظرفیت سرنشین"><Input type="number" value={p.car.seats} onChange={(e) => up({ car: { ...p.car!, seats: +e.target.value } })} /></Field>
                    <Field label="گیربکس"><Select value={p.car.transmission} onChange={(e) => up({ car: { ...p.car!, transmission: e.target.value as "اتومات" } })}><option>اتومات</option><option>دنده‌ای</option></Select></Field>
                    <Field label="سوخت"><Input value={p.car.fuel} onChange={(e) => up({ car: { ...p.car!, fuel: e.target.value } })} /></Field>
                    <Field label="چمدان"><Input type="number" value={p.car.bags} onChange={(e) => up({ car: { ...p.car!, bags: +e.target.value } })} /></Field>
                    <Field label="مدل (سال)"><Input type="number" value={p.car.year} onChange={(e) => up({ car: { ...p.car!, year: +e.target.value } })} /></Field>
                    <Field label="ودیعه (تومان)"><Input dir="ltr" value={p.car.deposit} onChange={(e) => up({ car: { ...p.car!, deposit: +e.target.value.replace(/\D/g, "") } })} /></Field>
                  </div>
                </Card>
              )}
              {p.hotel && (
                <Card title="مشخصات هتل">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="ستاره"><Select value={p.hotel.stars} onChange={(e) => up({ hotel: { ...p.hotel!, stars: +e.target.value } })}>{[1, 2, 3, 4, 5].map((s) => <option key={s} value={s}>{toFa(s)} ستاره</option>)}</Select></Field>
                    <Field label="منطقه"><Input value={p.hotel.area} onChange={(e) => up({ hotel: { ...p.hotel!, area: e.target.value } })} /></Field>
                    <Field label="ساعت ورود"><Input value={p.hotel.checkIn} onChange={(e) => up({ hotel: { ...p.hotel!, checkIn: e.target.value } })} /></Field>
                    <Field label="ساعت خروج"><Input value={p.hotel.checkOut} onChange={(e) => up({ hotel: { ...p.hotel!, checkOut: e.target.value } })} /></Field>
                    <Field label="امکانات" className="md:col-span-2"><TagInput value={p.hotel.amenities} onChange={(v) => up({ hotel: { ...p.hotel!, amenities: v } })} /></Field>
                  </div>
                </Card>
              )}
              {p.tour && (
                <Card title="مشخصات تور">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="تعداد شب"><Input type="number" value={p.tour.nights} onChange={(e) => up({ tour: { ...p.tour!, nights: +e.target.value } })} /></Field>
                    <Field label="ایرلاین"><Input value={p.tour.airline} onChange={(e) => up({ tour: { ...p.tour!, airline: e.target.value } })} /></Field>
                    <Field label="تاریخ‌های حرکت" className="md:col-span-2" hint="مثلاً ۱۸ آذر"><TagInput value={p.tour.departures} onChange={(v) => up({ tour: { ...p.tour!, departures: v } })} /></Field>
                    <div className="flex items-center justify-between rounded-2xl bg-surface-2 p-4"><span className="text-sm font-bold">ترانسفر فرودگاهی</span><Toggle checked={p.tour.transfer} onChange={(v) => up({ tour: { ...p.tour!, transfer: v } })} /></div>
                  </div>
                </Card>
              )}
            </div>
          )}

          {tab === "seo" && (
            <Card title="بهینه‌سازی برای موتور جستجو">
              <div className="mb-6 rounded-2xl border border-line bg-white p-4 text-left" dir="ltr">
                <p className="text-xs text-[#202124]">{site.url.replace(/^https?:\/\//, "")} › {productUrl(p).split("/").filter(Boolean).join(" › ")}</p>
                <p className="mt-1 truncate text-right text-lg text-[#1a0dab]" dir="rtl">{seoTitle} | {site.name}</p>
                <p className="mt-1 line-clamp-2 text-right text-sm text-[#4d5156]" dir="rtl">{seoDesc}</p>
              </div>
              <div className="grid gap-4">
                <Field label="عنوان سئو" hint={`${toFa(seoTitle.length)} / ۶۰ کاراکتر پیشنهادی`}><Input value={p.seoTitle ?? ""} onChange={(e) => up({ seoTitle: e.target.value })} placeholder={p.title} /></Field>
                <Field label="توضیحات متا" hint={`${toFa(seoDesc.length)} / ۱۶۰ کاراکتر پیشنهادی`}><Textarea rows={3} value={p.seoDescription ?? ""} onChange={(e) => up({ seoDescription: e.target.value })} placeholder={p.summary} /></Field>
              </div>
            </Card>
          )}
        </div>

        <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
          <Card title="انتشار">
            <div className="space-y-3">
              <div className="flex items-center justify-between"><span className="text-sm font-semibold">منتشر شده</span><Toggle checked={p.published} onChange={(v) => up({ published: v })} /></div>
              <div className="flex items-center justify-between"><span className="text-sm font-semibold">نمایش در صفحه اصلی</span><Toggle checked={!!p.featured} onChange={(v) => up({ featured: v })} /></div>
            </div>
          </Card>
          {p.type === "activity" && (
            <Card title="دسته‌بندی‌ها">
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => {
                  const on = p.categories.includes(c.slug);
                  return <button type="button" key={c.slug} onClick={() => up({ categories: on ? p.categories.filter((x) => x !== c.slug) : [...p.categories, c.slug] })} className={cn("rounded-xl border px-3 py-1.5 text-xs font-bold transition", on ? "border-brand bg-brand text-white" : "border-line hover:border-brand/40")}>{c.title}</button>;
                })}
              </div>
            </Card>
          )}
          <Card title="امتیاز نمایشی">
            <div className="grid grid-cols-2 gap-3">
              <Field label="امتیاز"><Input type="number" step="0.1" min={0} max={5} value={p.rating} onChange={(e) => up({ rating: +e.target.value })} /></Field>
              <Field label="تعداد نظر"><Input type="number" value={p.reviewsCount} onChange={(e) => up({ reviewsCount: +e.target.value })} /></Field>
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}
