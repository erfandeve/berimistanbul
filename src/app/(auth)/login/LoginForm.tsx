"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Field, Input } from "@/components/forms/Field";
import { PasswordInput } from "@/components/forms/PasswordInput";
import { store } from "@/lib/client-store";
import { users } from "@/lib/mock/content";
import { toEnDigits } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") ?? "/account";
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = toEnDigits(String(f.get("phone") ?? "").trim());
    const password = String(f.get("password") ?? "");
    const errs: Record<string, string> = {};
    if (!/^09\d{9}$/.test(phone)) errs.phone = "شماره موبایل معتبر نیست.";
    if (password.length < 6) errs.password = "رمز عبور حداقل ۶ کاراکتر است.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    // Frontend phase: mock sign-in. Replaced by a server action in the backend phase.
    const known = users.find((u) => u.phone === phone);
    store.login({ name: known?.name ?? "کاربر بریم استانبول", phone, email: known?.email, role: known?.role ?? "user" });
    router.push(known?.role === "admin" && next === "/account" ? "/admin" : next);
  };

  return (
    <>
      <h1 className="text-2xl font-black">خوش برگشتی 👋</h1>
      <p className="mt-2 text-sm text-muted">برای ورود، شماره موبایل و رمز عبور خود را وارد کنید.</p>
      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-4">
        <Field label="شماره موبایل" error={errors.phone}>
          <Input name="phone" inputMode="tel" autoComplete="tel" placeholder="09121234567" dir="ltr" className="text-right" aria-invalid={!!errors.phone} />
        </Field>
        <Field label="رمز عبور" error={errors.password}>
          <PasswordInput name="password" autoComplete="current-password" aria-invalid={!!errors.password} />
        </Field>
        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-[var(--brand)]" defaultChecked />مرا به خاطر بسپار</label>
          <Link href="/contact" className="font-semibold text-brand">فراموشی رمز؟</Link>
        </div>
        <button disabled={loading} className="h-13 w-full rounded-2xl bg-brand text-[15px] font-black text-white shadow-lg shadow-brand/25 transition hover:bg-brand-strong disabled:opacity-60">{loading ? "در حال ورود…" : "ورود"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        حساب کاربری ندارید؟ <Link href={`/register?next=${encodeURIComponent(next)}`} className="font-bold text-brand">ثبت‌نام کنید</Link>
      </p>
      <p className="mt-8 rounded-2xl bg-surface-2 p-3 text-center text-xs leading-6 text-muted">نسخه نمایشی: برای ورود به پنل مدیریت از شماره <span className="ltr font-bold">09120000000</span> با هر رمز ۶ کاراکتری استفاده کنید.</p>
    </>
  );
}
