/**
 * Data access layer.
 * In the frontend phase this reads from mock data; the backend phase swaps
 * these functions for database queries without touching the pages.
 */
import { products } from "./mock/products";
import { categories, faqs, posts, reviews, bankCards } from "./mock/content";
import type { ProductType } from "./types";

const published = () => products.filter((p) => p.published);

export async function getProducts(opts: { type?: ProductType; category?: string; q?: string; sort?: string } = {}) {
  let list = published();
  if (opts.type) list = list.filter((p) => p.type === opts.type);
  if (opts.category) list = list.filter((p) => p.categories.includes(opts.category!));
  if (opts.q) {
    const q = opts.q.trim().toLowerCase();
    list = list.filter((p) => [p.title, p.titleEn, p.summary, p.location].some((s) => s.toLowerCase().includes(q)));
  }
  switch (opts.sort) {
    case "cheap": list = [...list].sort((a, b) => a.price - b.price); break;
    case "expensive": list = [...list].sort((a, b) => b.price - a.price); break;
    case "rating": list = [...list].sort((a, b) => b.rating - a.rating); break;
    case "new": list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)); break;
    default: list = [...list].sort((a, b) => b.reviewsCount - a.reviewsCount);
  }
  return list;
}

export async function getProduct(type: ProductType, slug: string) {
  return published().find((p) => p.type === type && p.slug === slug) ?? null;
}

export async function getProductBySlug(slug: string) {
  return published().find((p) => p.slug === slug) ?? null;
}

export async function getRelated(id: string, type: ProductType, limit = 4) {
  return published().filter((p) => p.type === type && p.id !== id).slice(0, limit);
}

export async function getFeatured() {
  return published().filter((p) => p.featured);
}

export async function getSpecialOffers() {
  return published().filter((p) => p.specialOffer);
}

export async function getCategories() {
  return categories;
}

export async function getReviews(productId?: string) {
  return reviews.filter((r) => r.approved && (!productId || r.productId === productId));
}

export async function getPosts() {
  return posts.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  return posts.find((p) => p.slug === slug && p.published) ?? null;
}

export async function getFaqs() {
  return faqs;
}

export async function getBankCards() {
  return bankCards.filter((c) => c.active);
}
