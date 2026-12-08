import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-bg p-6 text-center">
      <div>
        <p className="text-7xl font-black text-brand">۴۰۴</p>
        <h1 className="mt-3 text-xl font-black">این صفحه گم شده، مثل یه توریست تو بازار بزرگ!</h1>
        <p className="mt-2 text-sm text-muted">ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.</p>
        <Link href="/" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3 text-sm font-bold text-white"><Compass className="h-4 w-4" />بازگشت به خانه</Link>
      </div>
    </div>
  );
}
