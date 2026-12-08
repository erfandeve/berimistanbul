"use client";
import { useState } from "react";
import { Ban, ShieldCheck, UserPlus } from "lucide-react";
import { admin, uid, useAdmin } from "@/lib/admin-store";
import type { User } from "@/lib/types";
import { faDate, toEnDigits, toFa } from "@/lib/utils";
import { Empty, Modal, PageHeader, SearchInput, Table, Tabs, Td, Th, Toggle } from "@/components/admin/ui";
import { Field, Input, Select } from "@/components/forms/Field";
import { toast } from "@/components/admin/toast";

export default function UsersPage() {
  const users = useAdmin((d) => d.users);
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"all" | "user" | "admin">("all");
  const [open, setOpen] = useState(false);
  const list = users.filter((u) => (role === "all" || u.role === role) && (!q || u.name.includes(q) || u.phone.includes(toEnDigits(q))));

  return (
    <>
      <PageHeader title="کاربران" subtitle={`${toFa(users.length)} کاربر ثبت‌نام کرده‌اند`} actions={<button onClick={() => setOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold text-white"><UserPlus className="h-4 w-4" />کاربر جدید</button>} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={role} onChange={setRole} items={[{ value: "all" as const, label: "همه" }, { value: "user" as const, label: "کاربران" }, { value: "admin" as const, label: "مدیران" }]} />
        <SearchInput value={q} onChange={setQ} placeholder="نام یا موبایل…" />
      </div>
      {list.length === 0 ? <Empty text="کاربری یافت نشد." /> : (
        <Table>
          <thead><tr><Th>کاربر</Th><Th>موبایل</Th><Th>نقش</Th><Th>سفارش‌ها</Th><Th>عضویت</Th><Th>فعال</Th></tr></thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id} className={u.blocked ? "opacity-60" : ""}>
                <Td>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft font-black text-brand">{u.name[0]}</span>
                    <div><p className="font-bold">{u.name}</p>{u.email && <p className="ltr text-right text-xs text-muted">{u.email}</p>}</div>
                  </div>
                </Td>
                <Td><span className="ltr">{u.phone}</span></Td>
                <Td>
                  <select value={u.role} onChange={(e) => { admin.patch("users", u.id, { role: e.target.value as User["role"] }); toast("نقش کاربر تغییر کرد"); }} className="h-9 rounded-xl border border-line bg-surface px-2 text-xs font-bold outline-none">
                    <option value="user">کاربر</option>
                    <option value="admin">مدیر</option>
                  </select>
                  {u.role === "admin" && <ShieldCheck className="mr-1 inline h-4 w-4 text-brand" />}
                </Td>
                <Td>{toFa(u.ordersCount)}</Td>
                <Td>{faDate(u.createdAt)}</Td>
                <Td>
                  <span className="inline-flex items-center gap-2">
                    <Toggle checked={!u.blocked} onChange={(v) => { admin.patch("users", u.id, { blocked: !v }); toast(v ? "کاربر فعال شد" : "کاربر مسدود شد", v ? "ok" : "err"); }} label="فعال" />
                    {u.blocked && <Ban className="h-4 w-4 text-danger" />}
                  </span>
                </Td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      <Modal open={open} onClose={() => setOpen(false)} title="افزودن کاربر">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const phone = toEnDigits(String(f.get("phone")));
            if (!/^09\d{9}$/.test(phone)) return toast("شماره موبایل معتبر نیست", "err");
            admin.upsert("users", { id: uid("u"), name: String(f.get("name")), phone, role: f.get("role") as User["role"], createdAt: new Date().toISOString(), ordersCount: 0 });
            toast("کاربر اضافه شد");
            setOpen(false);
          }}
        >
          <Field label="نام و نام خانوادگی"><Input name="name" required /></Field>
          <Field label="موبایل"><Input name="phone" required dir="ltr" className="text-right" /></Field>
          <Field label="نقش"><Select name="role"><option value="user">کاربر</option><option value="admin">مدیر</option></Select></Field>
          <button className="h-12 w-full rounded-2xl bg-brand font-bold text-white">افزودن</button>
        </form>
      </Modal>
    </>
  );
}
