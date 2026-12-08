import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const nf = new Intl.NumberFormat("fa-IR");

export function toFa(n: number | string) {
  if (typeof n === "number") return nf.format(n);
  return n.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
}

export function formatPrice(n: number) {
  return `${nf.format(n)} تومان`;
}

export function toEnDigits(s: string) {
  return s
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

export function faDate(
  date: Date | string,
  opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" },
) {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", opts).format(toDate(date));
}

/** Date-only strings ("2026-12-08") are calendar days, so parse them in local time, not UTC. */
export function toDate(date: Date | string) {
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [y, m, d] = date.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  return new Date(date);
}

export function faDateTime(date: Date | string) {
  return faDate(date, { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

export function unsplash(id: string, w = 1600) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
}

export function slugify(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export function maskCard(n: string) {
  return n.replace(/\s/g, "").replace(/(\d{4})(?=\d)/g, "$1 ");
}
