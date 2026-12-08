"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { admin, useAdmin } from "@/lib/admin-store";
import type { Category } from "@/lib/types";
import { slugify, toFa } from "@/lib/utils";
import { Modal, PageHeader } from "@/components/admin/ui";
import { Field, Input, Select, Textarea } from "@/components/forms/Field";
import { CatIcon } from "@/components/ui/CatIcon";
import { toast } from "@/components/admin/toast";

const icons = ["Flame", "Ship", "Landmark", "Building2", "Baby", "Heart", "Moon", "Sparkles", "MapPinned"];

export default function CategoriesPage() {
  const cats = useAdmin((d) => d.categories);
  const products = useAdmin((d) => d.products);
  const [edit, setEdit] = useState<Category | null>(null);
  const [isNew, setIsNew] = useState(false);

  return (
    <>
      <PageHeader title="دسته‌بندی‌ها" subtitle="دسته‌بندی تفریحات برای فیلتر و صفحات سئو" actions={<button onClick={() => { setIsNew(true); setEdit({ slug: "", title: "", icon: "Flame", description: "" }); }} className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" />دسته جدید</button>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cats.map((c) => (
          <div key={c.slug} className="flex items-start gap-4 rounded-3xl border border-line bg-surface p-5">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand"><CatIcon name={c.icon} className="h-6 w-6" /></span>
            <div className="min-w-0 flex-1">
              <p className="font-extrabold">{c.title}</p>
              <p className="ltr text-right text-xs text-muted">/activities?category={c.slug}</p>
              <p className="mt-2 line-clamp-2 text-xs text-muted">{c.description}</p>
              <p className="mt-2 text-xs font-bold text-brand">{toFa(products.filter((p) => p.categories.includes(c.slug)).length)} محصول</p>
            </div>
            <div className="flex flex-col gap-1">
              <button onClick={() => { setIsNew(false); setEdit(c); }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface-2" aria-label="ویرایش"><Pencil className="h-4 w-4" /></button>
              <button onClick={() => { if (confirm("حذف شود؟")) { admin.remove("categories", c.slug); toast("دسته حذف شد", "err"); } }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-danger/10 hover:text-danger" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={isNew ? "دسته جدید" : "ویرایش دسته"}>
        {edit && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const cat = { slug: isNew ? slugify(String(f.get("slug"))) : edit.slug, title: String(f.get("title")), icon: String(f.get("icon")), description: String(f.get("description")) };
              if (!cat.slug || !cat.title) return toast("عنوان و نامک الزامی است", "err");
              admin.upsert("categories", cat);
              toast("ذخیره شد");
              setEdit(null);
            }}
          >
            <Field label="عنوان"><Input name="title" defaultValue={edit.title} required /></Field>
            <Field label="نامک (انگلیسی)"><Input name="slug" defaultValue={edit.slug} disabled={!isNew} dir="ltr" /></Field>
            <Field label="آیکون"><Select name="icon" defaultValue={edit.icon}>{icons.map((i) => <option key={i}>{i}</option>)}</Select></Field>
            <Field label="توضیحات (متن معرفی صفحه دسته)"><Textarea name="description" rows={3} defaultValue={edit.description} /></Field>
            <button className="h-12 w-full rounded-2xl bg-brand font-bold text-white">ذخیره</button>
          </form>
        )}
      </Modal>
    </>
  );
}
