export type ProductType = "activity" | "tour" | "hotel" | "car";

export interface ProductOption {
  id: string;
  title: string;
  price: number;
  description?: string;
}

export interface Product {
  id: string;
  slug: string;
  type: ProductType;
  title: string;
  titleEn: string;
  summary: string;
  description: string; // html-safe simple markup (paragraphs separated by blank lines, ## headings)
  images: string[];
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  duration?: string;
  location: string;
  categories: string[];
  badges?: string[];
  featured?: boolean;
  specialOffer?: boolean;
  published: boolean;
  highlights: string[];
  includes?: string[];
  excludes?: string[];
  options: ProductOption[];
  car?: { seats: number; transmission: "اتومات" | "دنده‌ای"; fuel: string; bags: number; year: number; deposit: number; withDriver?: boolean };
  hotel?: { stars: number; area: string; checkIn: string; checkOut: string; amenities: string[] };
  tour?: { nights: number; airline: string; departures: string[]; transfer: boolean };
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
}

export interface Category {
  slug: string;
  title: string;
  icon: string;
  description: string;
}

export interface Review {
  id: string;
  productId: string;
  name: string;
  rating: number;
  body: string;
  date: string;
  approved: boolean;
  reply?: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  content: string;
  readMinutes: number;
  category: string;
  published: boolean;
  date: string;
}

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export interface BankCard {
  id: string;
  bank: string;
  number: string;
  holder: string;
  sheba: string;
  active: boolean;
}

export type OrderStatus =
  | "pending_payment"
  | "awaiting_review"
  | "confirmed"
  | "completed"
  | "rejected"
  | "cancelled";

export interface Order {
  code: string;
  productId: string;
  productTitle: string;
  productType: ProductType;
  productImage: string;
  optionTitle: string;
  unitPrice: number;
  quantity: number;
  total: number;
  date: string;
  endDate?: string;
  pickup?: string;
  customer: { name: string; phone: string; email?: string; notes?: string; travelers?: string };
  status: OrderStatus;
  payment?: { cardLast4: string; refNumber: string; paidAt: string; receipt?: string };
  adminNote?: string;
  createdAt: string;
  userPhone?: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: "user" | "admin";
  createdAt: string;
  ordersCount: number;
  blocked?: boolean;
}
