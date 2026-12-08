import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { getPost, getPosts, getFeatured } from "@/lib/data";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RichText } from "@/components/site/RichText";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProductCard } from "@/components/site/ProductCard";
import { faDate, toFa } from "@/lib/utils";
import { site } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/mag/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, images: [post.cover], publishedTime: post.date },
  };
}

export default async function PostPage({ params }: P) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const suggest = (await getFeatured()).slice(0, 2);
  return (
    <article className="container-x pt-6">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt, image: [post.cover], datePublished: post.date, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: `${site.url}/mag/${post.slug}` }} />
      <Breadcrumbs items={[{ name: "مجله سفر", href: "/mag" }, { name: post.title }]} />
      <div className="mx-auto mt-6 max-w-3xl">
        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-strong">{post.category}</span>
        <h1 className="mt-4 text-2xl font-black leading-[1.6] md:text-[34px]">{post.title}</h1>
        <div className="mt-3 flex gap-4 text-sm text-muted">
          <time dateTime={post.date}>{faDate(post.date)}</time>
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{toFa(post.readMinutes)} دقیقه</span>
        </div>
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[28px]">
          <Image src={post.cover} alt={post.title} fill priority sizes="(max-width:768px) 100vw, 768px" className="object-cover" />
        </div>
        <p className="mt-8 text-lg font-semibold leading-9">{post.excerpt}</p>
        <div className="mt-4"><RichText text={post.content} /></div>
        <aside className="mt-12 rounded-[28px] bg-surface p-5 md:p-7">
          <h2 className="mb-4 text-lg font-black">پیشنهاد برای سفر شما</h2>
          <div className="grid gap-4 sm:grid-cols-2">{suggest.map((p) => <ProductCard key={p.id} p={p} className="w-auto max-w-none" />)}</div>
        </aside>
      </div>
    </article>
  );
}
