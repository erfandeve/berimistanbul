import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { Post } from "@/lib/types";
import { faDate, toFa } from "@/lib/utils";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      <Link href={`/mag/${post.slug}`} className="absolute inset-0 z-10" aria-label={post.title} />
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={post.cover} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy">{post.category}</span>
      </div>
      <div className="p-5">
        <h3 className="line-clamp-2 text-base font-extrabold leading-7 group-hover:text-brand">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between text-xs text-muted">
          <time dateTime={post.date}>{faDate(post.date)}</time>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{toFa(post.readMinutes)} دقیقه مطالعه</span>
        </div>
      </div>
    </article>
  );
}
