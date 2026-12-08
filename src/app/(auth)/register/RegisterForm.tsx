"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Field, Input } from "@/components/forms/Field";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { store } from "@/lib/client-store";
import { cn, toEnDigits } from "@/lib/utils";

function strength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p) || /[a-z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}

export function RegisterForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") ?? "/account";
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pw, setPw] = useState("");
  const s = strength(pw);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = toEnDigits(String(f.get("phone") ?? "").trim());
    const errs: Record<string, string> = {};
    if (name.length < 3) errs.name = "نام و نام خانوادگی را وارد کنید.";
    if (!/^09\d{9}$/.test(phone)) errs.phone = "شماره موبایل معتبر نیست.";
    if (pw.length < 6) errs.password = "رمز عبور حداقل ۶ کاراکتر باشد.";
    if (pw !== f.get("confirm")) errs.confirm = "تکرار رمز عبور مطابقت ندارد.";
    if (!f.get("terms")) errs.terms = "پذیرش قوانین الزامی است.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    store.login({ name, phone, role: "user" });
    router.push(next);
  };

  return (
    <>
      <h1 className="text-2xl font-black">ساخت حساب کاربری</h1>
      <p className="mt-2 text-sm text-muted">با ثبت‌نام، سفارش‌ها و واچرهای خود را یک‌جا مدیریت کنید.</p>
      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-4">
        <Field label="نام و نام خانوادگی" error={errors.name}><Input name="name" autoComplete="name" aria-invalid={!!errors.name} /></Field>
        <Field label="شماره موبایل" error={errors.phone}><Input name="phone" inputMode="tel" autoComplete="tel" placeholder="09121234567" dir="ltr" className="text-right" aria-invalid={!!errors.phone} /></Field>
        <Field label="رمز عبور" error={errors.password}>
          <PasswordInput name="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} aria-invalid={!!errors.password} />
          <span className="mt-2 flex gap-1" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1 flex-1 rounded-full transition", i < s ? (s <= 1 ? "bg-danger" : s <= 2 ? "bg-gold" : "bg-success") : "bg-line")} />
            ))}
          </span>
        </Field>
        <Field label="تکرار رمز عبور" error={errors.confirm}><PasswordInput name="confirm" autoComplete="new-password" aria-invalid={!!errors.confirm} /></Field>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="terms" className="mt-1 h-4 w-4 accent-[var(--brand)]" />
          <span><Link href="/rules" className="font-bold text-brand">قوانین و مقررات</Link> را می‌پذیرم.{errors.terms && <span className="block text-xs font-semibold text-danger">{errors.terms}</span>}</span>
        </label>
        <button className="h-13 w-full rounded-2xl bg-brand text-[15px] font-black text-white shadow-lg shadow-brand/25 transition hover:bg-brand-strong">ثبت‌نام</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">قبلاً ثبت‌نام کرده‌اید؟ <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-bold text-brand">وارد شوید</Link></p>
    </>
  );
}
