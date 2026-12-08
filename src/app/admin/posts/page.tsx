"use client";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { admin, useAdmin } from "@/lib/admin-store";
import { faDate, toFa } from "@/lib/utils";
import { PageHeader, Table, Td, Th, Toggle } from "@/components/admin/ui";
import { toast } from "@/components/admin/toast";

export default function PostsPage() {
  const posts = useAdmin((d) => d.posts);
  return (
    <>
      <PageHeader title="مجله" subtitle="مقالات آموزشی و راهنمای سفر — مهم‌ترین ابزار سئو محتوایی" actions={<Link href="/admin/posts/new" className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" />مقاله جدید</Link>} />
      <Table>
        <thead><tr><Th>مقاله</Th><Th>دسته</Th><Th>زمان مطالعه</Th><Th>تاریخ</Th><Th>منتشر شده</Th><Th /></tr></thead>
        <tbody>
          {posts.map((p) => (
            <tr key={p.id}>
              <Td><div className="flex items-center gap-3"><div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={p.cover} alt="" fill sizes="64px" className="object-cover" /></div><Link href={`/admin/posts/${p.id}`} className="max-w-[300px] truncate font-bold hover:text-brand">{p.title}</Link></div></Td>
              <Td>{p.category}</Td>
              <Td>{toFa(p.readMinutes)} دقیقه</Td>
              <Td>{faDate(p.date)}</Td>
              <Td><Toggle checked={p.published} onChange={(v) => { admin.patch("posts", p.id, { published: v }); toast(v ? "منتشر شد" : "پیش‌نویس شد"); }} /></Td>
              <Td>
                <div className="flex justify-end gap-1">
                  <Link href={`/admin/posts/${p.id}`} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-surface-2" aria-label="ویرایش"><Pencil className="h-4 w-4" /></Link>
                  <button onClick={() => { if (confirm("حذف شود؟")) { admin.remove("posts", p.id); toast("مقاله حذف شد", "err"); } }} className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-danger/10 hover:text-danger" aria-label="حذف"><Trash2 className="h-4 w-4" /></button>
                </div>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
