"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { admin, uid, useAdmin } from "@/lib/admin-store";
import type { BankCard } from "@/lib/types";
import { maskCard, toEnDigits } from "@/lib/utils";
import { Modal, PageHeader, Toggle } from "@/components/admin/ui";
import { Field, Input } from "@/components/forms/Field";
import { toast } from "@/components/admin/toast";

export default function CardsPage() {
  const cards = useAdmin((d) => d.cards);
  const [edit, setEdit] = useState<BankCard | null>(null);

  return (
    <>
      <PageHeader title="کارت‌های بانکی" subtitle="کارت‌های فعال در صفحه پرداخت کارت به کارت به مشتری نمایش داده می‌شوند" actions={<button onClick={() => setEdit({ id: "", bank: "", number: "", holder: "", sheba: "", active: true })} className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" />افزودن کارت</button>} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((c, i) => (
          <div key={c.id} className={c.active ? "" : "opacity-55"}>
            <div className="relative overflow-hidden rounded-3xl p-5 text-white shadow-lg" style={{ background: i % 2 ? "linear-gradient(135deg,#1e3a5f,#0b1f3a)" : "linear-gradient(135deg,#12a3ad,#075e67)" }}>
              <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-white/10" />
              <p className="text-sm font-bold">{c.bank}</p>
              <p className="ltr mt-6 text-center text-xl font-black tracking-[0.12em]">{maskCard(c.number)}</p>
              <p className="mt-5 text-sm font-bold">{c.holder}</p>
              <p className="ltr mt-1 text-[11px] text-white/60">{c.sheba}</p>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-2.5">
              <span className="flex items-center gap-2 text-sm font-bold"><Toggle checked={c.active} onChange={(v) => { admin.patch("cards", c.id, { active: v }); toast(v ? "کارت فعال شد" : "کارت غیرفعال شد"); }} />{c.active ? "فعال" : "غیرفعال"}</span>
              <span className="flex gap-1">
                <button onClick={() => setEdit(c)} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface-2" aria-label="ویرایش"><Pencil className="h-4 w-4" /></button>
                <button onClick={() => { if (confirm("کارت حذف شود؟")) { admin.remove("cards", c.id); toast("کارت حذف شد", "err"); } }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-danger/10 hover:text-danger" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
              </span>
            </div>
          </div>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "ویرایش کارت" : "کارت جدید"}>
        {edit && (
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const number = toEnDigits(String(f.get("number"))).replace(/\D/g, "");
              if (number.length !== 16) return toast("شماره کارت باید ۱۶ رقم باشد", "err");
              admin.upsert("cards", { ...edit, id: edit.id || uid("b"), bank: String(f.get("bank")), number, holder: String(f.get("holder")), sheba: String(f.get("sheba")).toUpperCase() });
              toast("کارت ذخیره شد");
              setEdit(null);
            }}
          >
            <Field label="نام بانک"><Input name="bank" defaultValue={edit.bank} required /></Field>
            <Field label="شماره کارت"><Input name="number" defaultValue={edit.number} required dir="ltr" inputMode="numeric" maxLength={19} /></Field>
            <Field label="نام صاحب حساب"><Input name="holder" defaultValue={edit.holder} required /></Field>
            <Field label="شماره شبا"><Input name="sheba" defaultValue={edit.sheba} dir="ltr" placeholder="IR..." /></Field>
            <button className="h-12 w-full rounded-2xl bg-brand font-bold text-white">ذخیره</button>
          </form>
        )}
      </Modal>
    </>
  );
}
