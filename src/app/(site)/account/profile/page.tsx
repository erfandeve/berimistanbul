"use client";
import { useState } from "react";
import { store, useStore } from "@/lib/client-store";
import { Field, Input } from "@/components/forms/Field";
import { PasswordInput } from "@/components/forms/PasswordInput";

export default function ProfilePage() {
  const user = useStore((s) => s.user);
  const [msg, setMsg] = useState("");
  if (!user) return null;
  return (
    <div className="space-y-6">
      <form
        className="rounded-[28px] border border-line bg-surface p-5 md:p-7"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          store.updateProfile({ name: String(f.get("name")), email: String(f.get("email")) });
          setMsg("اطلاعات با موفقیت ذخیره شد.");
        }}
      >
        <h1 className="text-lg font-black">اطلاعات حساب</h1>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="نام و نام خانوادگی"><Input name="name" defaultValue={user.name} /></Field>
          <Field label="شماره موبایل" hint="برای تغییر شماره با پشتیبانی تماس بگیرید"><Input defaultValue={user.phone} disabled dir="ltr" className="text-right opacity-70" /></Field>
          <Field label="ایمیل" className="md:col-span-2"><Input name="email" type="email" defaultValue={user.email} dir="ltr" className="text-right" /></Field>
        </div>
        {msg && <p className="mt-4 rounded-xl bg-success/10 px-3 py-2 text-sm font-semibold text-success">{msg}</p>}
        <button className="mt-5 h-12 rounded-2xl bg-brand px-8 text-sm font-bold text-white hover:bg-brand-strong">ذخیره تغییرات</button>
      </form>
      <form className="rounded-[28px] border border-line bg-surface p-5 md:p-7" onSubmit={(e) => { e.preventDefault(); setMsg("رمز عبور تغییر کرد."); }}>
        <h2 className="text-lg font-black">تغییر رمز عبور</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <Field label="رمز فعلی"><PasswordInput name="current" autoComplete="current-password" /></Field>
          <Field label="رمز جدید"><PasswordInput name="new" autoComplete="new-password" /></Field>
          <Field label="تکرار رمز جدید"><PasswordInput name="confirm" autoComplete="new-password" /></Field>
        </div>
        <button className="mt-5 h-12 rounded-2xl border border-line px-8 text-sm font-bold hover:border-brand hover:text-brand">تغییر رمز</button>
      </form>
    </div>
  );
}
