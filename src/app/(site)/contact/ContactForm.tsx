"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Field, Input, Textarea } from "@/components/forms/Field";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="grid place-items-center rounded-[28px] border border-line bg-surface p-10 text-center">
        <div><CheckCircle2 className="mx-auto h-12 w-12 text-success" /><p className="mt-3 text-lg font-black">پیام شما ارسال شد</p><p className="mt-1 text-sm text-muted">همکاران ما به زودی با شما تماس می‌گیرند.</p></div>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-[28px] border border-line bg-surface p-5 md:p-7">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="نام"><Input name="name" required /></Field>
        <Field label="شماره تماس"><Input name="phone" required inputMode="tel" dir="ltr" className="text-right" /></Field>
        <Field label="موضوع" className="md:col-span-2"><Input name="subject" /></Field>
        <Field label="پیام" className="md:col-span-2"><Textarea name="message" rows={5} required /></Field>
      </div>
      <button className="mt-5 h-12 rounded-2xl bg-brand px-8 text-sm font-bold text-white hover:bg-brand-strong">ارسال پیام</button>
    </form>
  );
}
