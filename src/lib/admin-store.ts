"use client";
/**
 * Admin-side store for the frontend phase: seeded from mock data and persisted
 * to localStorage so every CRUD screen is fully usable. The backend phase swaps
 * this for server actions + database.
 */
import { useSyncExternalStore } from "react";
import { products } from "./mock/products";
import { bankCards, categories, faqs, posts, reviews, sampleOrders, users } from "./mock/content";
import { site } from "./site";
import type { BankCard, Category, Faq, Order, Post, Product, Review, User } from "./types";

export type Settings = typeof site & { paymentMinutes: number; tourDepositPercent: number; seoTitle: string; seoDescription: string; announcement: string };

type DB = {
  products: Product[];
  orders: Order[];
  users: User[];
  reviews: Review[];
  posts: Post[];
  cards: BankCard[];
  faqs: Faq[];
  categories: Category[];
  settings: Settings;
};

const KEY = "berim-istanbul-admin-v1";
const seed = (): DB => ({
  products: structuredClone(products),
  orders: structuredClone(sampleOrders),
  users: structuredClone(users),
  reviews: structuredClone(reviews),
  posts: structuredClone(posts),
  cards: structuredClone(bankCards),
  faqs: structuredClone(faqs),
  categories: structuredClone(categories),
  settings: { ...site, paymentMinutes: 60, tourDepositPercent: 50, seoTitle: `${site.name} | ${site.tagline}`, seoDescription: site.description, announcement: "تخفیف‌های ویژه پاییز تا ۲۵٪" },
});

let db: DB = seed();
let loaded = false;
const listeners = new Set<() => void>();
const serverDb = seed();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) db = { ...db, ...JSON.parse(raw) };
  } catch {}
}
function commit(next: DB) {
  db = next;
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {}
  listeners.forEach((l) => l());
}

export function useAdmin<T>(sel: (d: DB) => T): T {
  return useSyncExternalStore(
    (l) => { load(); listeners.add(l); return () => listeners.delete(l); },
    () => { load(); return sel(db); },
    () => sel(serverDb),
  );
}

type Col = Exclude<keyof DB, "settings">;
type Item<C extends Col> = DB[C][number];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const idOf = (x: any) => (x.id ?? x.code ?? x.slug) as string;

export const admin = {
  get: () => { load(); return db; },
  upsert<C extends Col>(col: C, item: Item<C>) {
    const list = db[col] as Item<C>[];
    const id = idOf(item);
    const exists = list.some((x) => idOf(x) === id);
    commit({ ...db, [col]: exists ? list.map((x) => (idOf(x) === id ? item : x)) : [item, ...list] });
  },
  patch<C extends Col>(col: C, id: string, patch: Partial<Item<C>>) {
    const list = db[col] as Item<C>[];
    commit({ ...db, [col]: list.map((x) => (idOf(x) === id ? { ...x, ...patch } : x)) });
  },
  remove<C extends Col>(col: C, id: string) {
    const list = db[col] as Item<C>[];
    commit({ ...db, [col]: list.filter((x) => idOf(x) !== id) });
  },
  saveSettings(s: Partial<Settings>) {
    commit({ ...db, settings: { ...db.settings, ...s } });
  },
  reset() { commit(seed()); },
};

export const uid = (p = "") => p + Math.random().toString(36).slice(2, 9);
