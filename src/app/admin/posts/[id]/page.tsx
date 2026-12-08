"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use, useState } from "react";
import { ArrowRight, Save } from "lucide-react";
import { admin, uid, useAdmin } from "@/lib/admin-store";
import type { Post } from "@/lib/types";
import { slugify, toFa } from "@/lib/utils";
import { Card, Toggle } from "@/components/admin/ui";
import { Field, Input, Textarea } from "@/components/forms/Field";
import { RichText } from "@/components/site/RichText";
import { toast } from "@/components/admin/toast";

export default function PostEditor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const existing = useAdmin((d) => d.posts.find((p) => p.id === id));
  const isNew = id === "new";
  const [p, setP] = useState<Post>(existing ?? { id: uid("m"), slug: "", title: "", excerpt: "", cover: "", content: "", readMinutes: 5, category: "راهنمای سفر", published: false, date: new Date().toISOString().slice(0, 10) });
  const [preview, setPreview] = useState(false);
  if (!isNew && !existing) return <p className="text-muted">مقاله یافت نشد.</p>;
  const up = (x: Partial<Post>) => setP((s) => ({ ...s, ...x }));

  const save = () => {
    if (!p.title || !p.slug) return toast("عنوان و نامک الزامی است", "err");
    const words = p.content.split(/\s+/).length;
    admin.upsert("posts", { ...p, readMinutes: Math.max(1, Math.round(words / 200)) });
    toast("مقاله ذخیره شد");
    if (isNew) router.push("/admin/posts");
  };

  return (
    <>
      <Link href="/admin/posts" className="mb-3 inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-brand"><ArrowRight className="h-4 w-4" />بازگشت</Link>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-black md:text-2xl">{isNew ? "مقاله جدید" : "ویرایش مقاله"}</h1>
        <button onClick={save} className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 text-sm font-bold text-white"><Save className="h-4 w-4" />ذخیره</button>
      </div>
      <div className="grid gap-6 grid-cols-1 xl:grid-cols-[1fr_320px]">
        <Card>
          <div className="space-y-4">
            <Field label="عنوان"><Input value={p.title} onChange={(e) => up({ title: e.target.value })} className="text-lg font-bold" /></Field>
            <Field label="خلاصه / توضیحات متا" hint={`${toFa(p.excerpt.length)} / ۱۶۰`}><Textarea rows={2} value={p.excerpt} onChange={(e) => up({ excerpt: e.target.value })} /></Field>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm font-bold">متن مقاله</span>
                <button type="button" onClick={() => setPreview((v) => !v)} className="text-xs font-bold text-brand">{preview ? "ویرایش" : "پیش‌نمایش"}</button>
              </div>
              {preview ? <div className="min-h-[360px] rounded-2xl border border-line p-5"><RichText text={p.content} /></div> : <Textarea rows={16} value={p.content} onChange={(e) => up({ content: e.target.value })} placeholder={"پاراگراف اول…\n\n## تیتر بخش\nمتن بخش…"} />}
            </div>
          </div>
        </Card>
        <aside className="space-y-6">
          <Card title="انتشار"><div className="flex items-center justify-between"><span className="text-sm font-semibold">منتشر شده</span><Toggle checked={p.published} onChange={(v) => up({ published: v })} /></div></Card>
          <Card title="تنظیمات">
            <div className="space-y-4">
              <Field label="نامک"><Input dir="ltr" value={p.slug} onChange={(e) => up({ slug: slugify(e.target.value) })} /></Field>
              <Field label="دسته"><Input value={p.category} onChange={(e) => up({ category: e.target.value })} /></Field>
              <Field label="لینک تصویر کاور"><Input dir="ltr" value={p.cover} onChange={(e) => up({ cover: e.target.value })} /></Field>
              {p.cover.startsWith("http") && <div className="relative aspect-[16/10] overflow-hidden rounded-2xl"><Image src={p.cover} alt="" fill sizes="300px" className="object-cover" /></div>}
            </div>
          </Card>
        </aside>
      </div>
    </>
  );
}
