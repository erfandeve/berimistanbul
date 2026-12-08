import type { MetadataRoute } from "next";
import { getPosts, getProducts } from "@/lib/data";
import { productUrl } from "@/lib/catalog";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([getProducts(), getPosts()]);
  const u = (p: string) => new URL(p, site.url).toString();
  const statics = ["/", "/activities", "/tours", "/hotels", "/car-rental", "/mag", "/about", "/contact", "/faq", "/rules"];
  return [
    ...statics.map((p) => ({ url: u(p), changeFrequency: "daily" as const, priority: p === "/" ? 1 : 0.8 })),
    ...products.map((p) => ({ url: u(productUrl(p)), lastModified: p.createdAt, changeFrequency: "weekly" as const, priority: 0.9, images: p.images.slice(0, 1) })),
    ...posts.map((p) => ({ url: u(`/mag/${p.slug}`), lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
