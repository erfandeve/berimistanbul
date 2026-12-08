"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Copy, ExternalLink, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { admin, uid, useAdmin } from "@/lib/admin-store";
import type { ProductType } from "@/lib/types";
import { productUrl, typeMeta } from "@/lib/catalog";
import { toFa } from "@/lib/utils";
import { Empty, PageHeader, SearchInput, Table, Tabs, Td, Th, Toggle } from "@/components/admin/ui";
import { toast } from "@/components/admin/toast";

export default function ProductsPage() {
  const products = useAdmin((d) => d.products);
  const [type, setType] = useState<"all" | ProductType>("all");
  const [q, setQ] = useState("");
  const list = products.filter((p) => (type === "all" || p.type === type) && (!q || p.title.includes(q) || p.titleEn.toLowerCase().includes(q.toLowerCase())));

  return (
    <>
      <PageHeader
        title="محصولات و خدمات"
        subtitle="تفریحات، تورها، هتل‌ها و خودروها را از اینجا مدیریت کنید"
        actions={<Link href="/admin/products/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white hover:bg-brand-strong"><Plus className="h-4 w-4" />محصول جدید</Link>}
      />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs value={type} onChange={setType} items={[{ value: "all" as const, label: "همه", count: products.length }, ...(Object.keys(typeMeta) as ProductType[]).map((t) => ({ value: t, label: typeMeta[t].label, count: products.filter((p) => p.type === t).length }))]} />
        <SearchInput value={q} onChange={setQ} placeholder="جستجوی عنوان…" />
      </div>
      {list.length === 0 ? <Empty text="محصولی یافت نشد." /> : (
        <Table>
          <thead><tr><Th>محصول</Th><Th>نوع</Th><Th>قیمت پایه (تومان)</Th><Th>امتیاز</Th><Th>ویژه</Th><Th>منتشر شده</Th><Th className="text-left">عملیات</Th></tr></thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-2">{p.images[0] && <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover" />}</div>
                    <div className="min-w-0"><Link href={`/admin/products/${p.id}`} className="block max-w-[260px] truncate font-bold hover:text-brand">{p.title}</Link><p className="ltr max-w-[260px] truncate text-right text-xs text-muted">{p.slug}</p></div>
                  </div>
                </Td>
                <Td><span className="rounded-lg bg-surface-2 px-2 py-1 text-xs font-bold">{typeMeta[p.type].label}</span></Td>
                <Td>
                  <b>{toFa(p.price)}</b>
                  {p.oldPrice && <del className="mr-2 text-xs text-muted">{toFa(p.oldPrice)}</del>}
                </Td>
                <Td><span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-gold text-gold" />{toFa(p.rating)}</span></Td>
                <Td><Toggle checked={!!p.featured} onChange={(v) => { admin.patch("products", p.id, { featured: v }); toast(v ? "به پیشنهادهای صفحه اصلی اضافه شد" : "از پیشنهادها حذف شد"); }} label="ویژه" /></Td>
                <Td><Toggle checked={p.published} onChange={(v) => { admin.patch("products", p.id, { published: v }); toast(v ? "منتشر شد" : "به پیش‌نویس منتقل شد"); }} label="انتشار" /></Td>
                <Td>
                  <div className="flex justify-end gap-1">
                    <a href={productUrl(p)} target="_blank" className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface-2 hover:text-fg" aria-label="مشاهده"><ExternalLink className="h-4 w-4" /></a>
                    <button onClick={() => { admin.upsert("products", { ...p, id: uid("p"), slug: `${p.slug}-copy`, title: `${p.title} (کپی)`, published: false }); toast("نسخه کپی ساخته شد"); }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface-2 hover:text-fg" aria-label="کپی"><Copy className="h-4 w-4" /></button>
                    <Link href={`/admin/products/${p.id}`} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-brand-soft hover:text-brand" aria-label="ویرایش"><Pencil className="h-4 w-4" /></Link>
                    <button onClick={() => { if (confirm(`«${p.title}» حذف شود؟`)) { admin.remove("products", p.id); toast("محصول حذف شد", "err"); } }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-danger/10 hover:text-danger" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}
