import type { OrderStatus, ProductType } from "./types";

export const typeMeta: Record<ProductType, { label: string; plural: string; path: string; unit: string }> = {
  activity: { label: "تفریحات", plural: "تفریحات و جاذبه‌ها", path: "/activities", unit: "هر نفر" },
  tour: { label: "تور", plural: "تورهای استانبول", path: "/tours", unit: "هر نفر" },
  hotel: { label: "هتل", plural: "هتل‌های استانبول", path: "/hotels", unit: "هر شب" },
  car: { label: "خودرو", plural: "اجاره خودرو در استانبول", path: "/car-rental", unit: "هر روز" },
};

export const productUrl = (p: { type: ProductType; slug: string }) => `${typeMeta[p.type].path}/${p.slug}`;

export const orderStatusMeta: Record<OrderStatus, { label: string; tone: "amber" | "blue" | "green" | "slate" | "red" }> = {
  pending_payment: { label: "در انتظار پرداخت", tone: "amber" },
  awaiting_review: { label: "در حال بررسی پرداخت", tone: "blue" },
  confirmed: { label: "تایید شده", tone: "green" },
  completed: { label: "انجام شده", tone: "slate" },
  rejected: { label: "پرداخت رد شد", tone: "red" },
  cancelled: { label: "لغو شده", tone: "red" },
};
