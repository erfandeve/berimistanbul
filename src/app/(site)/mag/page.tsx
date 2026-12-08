import type { Metadata } from "next";
import { getPosts } from "@/lib/data";
import { PostCard } from "@/components/site/PostCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "مجله سفر استانبول | راهنما و نکات سفر",
  description: "راهنمای سفر به استانبول، بهترین جاذبه‌ها، هزینه سفر، اجاره خودرو و نکات کاربردی برای مسافران ایرانی.",
  alternates: { canonical: "/mag" },
};

export default async function MagPage() {
  const posts = await getPosts();
  return (
    <div className="container-x pt-6">
      <Breadcrumbs items={[{ name: "مجله سفر" }]} />
      <h1 className="mt-5 text-2xl font-black md:text-[32px]">مجله سفر بریم استانبول</h1>
      <p className="mt-2 text-sm text-muted">هر آنچه قبل و حین سفر به استانبول باید بدانید.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  );
}
