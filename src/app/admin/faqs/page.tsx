"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { admin, uid, useAdmin } from "@/lib/admin-store";
import type { Faq } from "@/lib/types";
import { Modal, PageHeader } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/forms/Field";
import { toast } from "@/components/admin/toast";

export default function FaqsPage() {
  const faqs = useAdmin((d) => d.faqs);
  const [edit, setEdit] = useState<Faq | null>(null);
  return (
    <>
      <PageHeader title="سوالات متداول" subtitle="در صفحه اصلی و صفحه سوالات (با اسکیمای FAQ برای گوگل) نمایش داده می‌شود" actions={<button onClick={() => setEdit({ id: "", q: "", a: "" })} className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" />سوال جدید</button>} />
      <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
        {faqs.map((f) => (
          <div key={f.id} className="flex items-start gap-4 p-5">
            <div className="flex-1"><p className="font-bold">{f.q}</p><p className="mt-1.5 text-sm leading-7 text-muted">{f.a}</p></div>
            <button onClick={() => setEdit(f)} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface-2" aria-label="ویرایش"><Pencil className="h-4 w-4" /></button>
            <button onClick={() => { admin.remove("faqs", f.id); toast("حذف شد", "err"); }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-danger/10 hover:text-danger" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "ویرایش سوال" : "سوال جدید"}>
        {edit && (
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); admin.upsert("faqs", { id: edit.id || uid("f"), q: String(f.get("q")), a: String(f.get("a")) }); toast("ذخیره شد"); setEdit(null); }}>
            <Field label="سوال"><Input name="q" defaultValue={edit.q} required /></Field>
            <Field label="پاسخ"><Textarea name="a" rows={5} defaultValue={edit.a} required /></Field>
            <button className="h-12 w-full rounded-2xl bg-brand font-bold text-white">ذخیره</button>
          </form>
        )}
      </Modal>
    </>
  );
}
