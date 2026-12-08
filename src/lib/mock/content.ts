import type { BankCard, Category, Faq, Order, Post, Review, User } from "../types";
import { unsplash } from "../utils";
import { IMG } from "./products";

export const categories: Category[] = [
  { slug: "popular", title: "پرطرفدار", icon: "Flame", description: "محبوب‌ترین انتخاب‌های مسافران ایرانی" },
  { slug: "cruise", title: "کشتی و بسفر", icon: "Ship", description: "تورهای کشتی روی تنگه بسفر" },
  { slug: "landmark", title: "جاذبه‌های تاریخی", icon: "Landmark", description: "ایاصوفیه، گالاتا و بناهای تاریخی" },
  { slug: "museum", title: "موزه و کاخ", icon: "Building2", description: "کاخ‌ها و موزه‌های عثمانی" },
  { slug: "family", title: "خانوادگی", icon: "Baby", description: "تفریحات مناسب کودکان و خانواده" },
  { slug: "couples", title: "زوج‌ها", icon: "Heart", description: "تجربه‌های رمانتیک برای دو نفر" },
  { slug: "night", title: "تفریحات شبانه", icon: "Moon", description: "شام، شو و شب‌گردی" },
  { slug: "spa", title: "حمام و اسپا", icon: "Sparkles", description: "حمام ترکی و ماساژ" },
  { slug: "daytrip", title: "تور یک روزه", icon: "MapPinned", description: "کاپادوکیا، جزایر پرنس و بورسا" },
];

export const reviews: Review[] = [
  { id: "r1", productId: "p1", name: "سارا م.", rating: 5, body: "خیلی خوب بود، واچر رو دو دقیقه بعد از پرداخت تو واتساپ گرفتم و بدون هیچ مشکلی سوار کشتی شدیم.", date: "2026-11-21", approved: true, reply: "ممنون از اعتماد شما سارا جان 🌷" },
  { id: "r2", productId: "p1", name: "محمدرضا ک.", rating: 4, body: "منظره عالی بود. فقط یکم شلوغ بود ولی ارزشش رو داشت.", date: "2026-11-10", approved: true },
  { id: "r3", productId: "p7", name: "نگار ا.", rating: 5, body: "بهترین تجربه زندگیم! پشتیبانی هم شب قبل پیام داد و ساعت دقیق ترانسفر رو هماهنگ کرد.", date: "2026-10-30", approved: true },
  { id: "r4", productId: "t1", name: "علی ر.", rating: 5, body: "تور خیلی منظم بود، لیدر فارسی‌زبان واقعاً کمک کرد. هتل تکسیم هم تمیز بود.", date: "2026-11-02", approved: true },
  { id: "r5", productId: "p3", name: "مریم ح.", rating: 5, body: "راهنما اطلاعات خیلی خوبی داشت، اصلاً خسته نشدیم.", date: "2026-11-15", approved: true },
  { id: "r6", productId: "c1", name: "حسین ن.", rating: 5, body: "ماشین رو دقیقاً سر ساعت جلوی هتل تحویل دادن. کارت به کارت هم خیلی راحت بود.", date: "2026-11-18", approved: true },
  { id: "r7", productId: "p2", name: "الهام ص.", rating: 4, body: "شام خوب بود و برنامه‌ها جذاب. پیشنهاد می‌کنم میز VIP بگیرید.", date: "2026-11-25", approved: true },
  { id: "r8", productId: "h1", name: "کاوه ب.", rating: 5, body: "منظره اتاق فوق‌العاده بود و صبحانه کامل.", date: "2026-12-01", approved: false },
];

export const posts: Post[] = [
  {
    id: "m1",
    slug: "istanbul-travel-guide",
    title: "راهنمای کامل سفر به استانبول برای ایرانی‌ها",
    excerpt: "از ویزا و ارز تا بهترین محله برای اقامت؛ هر چیزی که قبل از سفر به استانبول باید بدانید.",
    cover: unsplash(IMG.galata, 1200),
    content:
      "استانبول یکی از محبوب‌ترین مقاصد ایرانیان است. ایرانیان برای سفرهای کوتاه به ترکیه نیاز به ویزا ندارند.\n\n## بهترین زمان سفر\nبهار و پاییز بهترین فصل‌ها هستند؛ هوا معتدل و شهر کمتر شلوغ است.\n\n## کجا اقامت کنیم؟\nسلطان احمد برای دیدن جاذبه‌های تاریخی، تکسیم برای خرید و تفریحات شبانه، و شیشلی برای سفرهای خانوادگی.\n\n## حمل و نقل\nکارت استانبول‌کارت را تهیه کنید؛ با آن می‌توانید از مترو، اتوبوس، تراموا و کشتی‌ها استفاده کنید.",
    readMinutes: 7,
    category: "راهنمای سفر",
    published: true,
    date: "2026-11-28",
  },
  {
    id: "m2",
    slug: "best-bosphorus-cruises",
    title: "مقایسه انواع تور کشتی بسفر؛ کدام را انتخاب کنیم؟",
    excerpt: "کشتی عمومی، تور تفریحی، کشتی شام یا قایق خصوصی؟ مزایا و هزینه هر کدام.",
    cover: unsplash(IMG.skyline, 1200),
    content:
      "تنگه بسفر را می‌توان به چند روش دید.\n\n## کشتی عمومی شهری\nارزان‌ترین گزینه ولی بدون توضیحات.\n\n## تور تفریحی دو ساعته\nبهترین تعادل بین هزینه و تجربه.\n\n## کشتی شام\nبرای یک شب خاص و رمانتیک.",
    readMinutes: 5,
    category: "تفریحات",
    published: true,
    date: "2026-11-15",
  },
  {
    id: "m3",
    slug: "cappadocia-balloon-guide",
    title: "پرواز با بالون در کاپادوکیا؛ هزینه، زمان و نکات",
    excerpt: "بهترین فصل پرواز، تفاوت سبدها و چطور شانس لغو پرواز را کم کنیم.",
    cover: unsplash(IMG.balloons, 1200),
    content:
      "پرواز با بالون معمولاً در طلوع آفتاب انجام می‌شود.\n\n## بهترین فصل\nاردیبهشت تا مهر کمترین احتمال لغو پرواز را دارد.\n\n## چه بپوشیم؟\nلباس لایه‌لایه؛ صبح‌ها سرد است ولی بالای سبد به دلیل مشعل گرم می‌شود.",
    readMinutes: 6,
    category: "راهنمای سفر",
    published: true,
    date: "2026-10-30",
  },
  {
    id: "m4",
    slug: "renting-a-car-in-istanbul",
    title: "اجاره خودرو در استانبول: مدارک لازم و قوانین رانندگی",
    excerpt: "گواهینامه بین‌المللی، ودیعه، عوارض پل‌ها و پارکینگ؛ همه نکات رانندگی در استانبول.",
    cover: unsplash(IMG.bmwM4, 1200),
    content:
      "برای اجاره خودرو در ترکیه گواهینامه بین‌المللی یا گواهینامه ایرانی به همراه ترجمه رسمی لازم است.\n\n## ودیعه\nبسته به کلاس خودرو، مبلغی به عنوان ودیعه دریافت و پس از تحویل خودرو بازگردانده می‌شود.\n\n## عوارض\nعوارض پل‌ها و بزرگراه‌ها از طریق برچسب HGS پرداخت می‌شود.",
    readMinutes: 4,
    category: "اجاره خودرو",
    published: true,
    date: "2026-10-12",
  },
];

export const faqs: Faq[] = [
  { id: "f1", q: "پرداخت چطور انجام می‌شود؟", a: "پس از ثبت سفارش، شماره کارت به شما نمایش داده می‌شود. مبلغ را کارت به کارت کنید و شماره پیگیری و تصویر رسید را در صفحه سفارش ثبت کنید. پس از تایید کارشناس، واچر برای شما ارسال می‌شود." },
  { id: "f2", q: "واچر یا بلیط چه زمانی ارسال می‌شود؟", a: "برای بیشتر تفریحات، بلیط کمتر از یک ساعت بعد از تایید پرداخت در واتساپ و پنل کاربری شما قرار می‌گیرد." },
  { id: "f3", q: "آیا امکان لغو و استرداد وجود دارد؟", a: "بله؛ تا ۴۸ ساعت قبل از زمان استفاده می‌توانید سفارش را لغو کنید و مبلغ (به جز موارد غیرقابل استرداد) بازگردانده می‌شود." },
  { id: "f4", q: "برای سفر به استانبول ویزا لازم است؟", a: "ایرانیان برای اقامت کوتاه‌مدت گردشگری در ترکیه نیاز به ویزا ندارند؛ فقط پاسپورت با حداقل ۶ ماه اعتبار لازم است." },
  { id: "f5", q: "برای اجاره خودرو چه مدارکی لازم است؟", a: "پاسپورت، گواهینامه بین‌المللی یا گواهینامه ایرانی با ترجمه رسمی، و پرداخت ودیعه هنگام تحویل خودرو." },
  { id: "f6", q: "آیا پشتیبانی فارسی‌زبان در استانبول دارید؟", a: "بله؛ تیم ما در استانبول به صورت ۲۴ ساعته از طریق واتساپ و تلفن پاسخگوی شماست." },
];

export const bankCards: BankCard[] = [
  { id: "b1", bank: "بانک ملت", number: "6104337900000000", holder: "شرکت بریم استانبول", sheba: "IR000120000000000000000000", active: true },
  { id: "b2", bank: "بانک سامان", number: "6219861000000000", holder: "شرکت بریم استانبول", sheba: "IR000560000000000000000000", active: true },
];

const now = Date.now();
const daysAgo = (d: number) => new Date(now - d * 86400000).toISOString();

export const sampleOrders: Order[] = [
  { code: "BI-48213", productId: "p1", productTitle: "تور کشتی تفریحی تنگه بسفر", productType: "activity", productImage: unsplash(IMG.skyline, 400), optionTitle: "بزرگسال", unitPrice: 1450000, quantity: 2, total: 2900000, date: daysAgo(-5), customer: { name: "سارا محمدی", phone: "09121234567" }, status: "awaiting_review", payment: { cardLast4: "4521", refNumber: "784512", paidAt: daysAgo(0) }, createdAt: daysAgo(0) },
  { code: "BI-48207", productId: "t1", productTitle: "تور استانبول ۴ شب و ۵ روز", productType: "tour", productImage: unsplash(IMG.plane, 400), optionTitle: "هتل ۴ ستاره — تکسیم", unitPrice: 34500000, quantity: 2, total: 69000000, date: daysAgo(-14), customer: { name: "علی رضایی", phone: "09351112233" }, status: "confirmed", payment: { cardLast4: "1180", refNumber: "552190", paidAt: daysAgo(1) }, createdAt: daysAgo(1) },
  { code: "BI-48195", productId: "c1", productTitle: "تویوتا کرولا ۲۰۲۵", productType: "car", productImage: unsplash(IMG.bmwM4, 400), optionTitle: "بدون راننده", unitPrice: 2600000, quantity: 3, total: 7800000, date: daysAgo(-3), endDate: daysAgo(-6), pickup: "فرودگاه استانبول (IST)", customer: { name: "حسین نوری", phone: "09127778899" }, status: "pending_payment", createdAt: daysAgo(2) },
  { code: "BI-48170", productId: "p7", productTitle: "پرواز با بالون در کاپادوکیا", productType: "activity", productImage: unsplash(IMG.balloons, 400), optionTitle: "سبد کامفورت (۱۲ نفره)", unitPrice: 18900000, quantity: 2, total: 37800000, date: daysAgo(-20), customer: { name: "نگار احمدی", phone: "09105556677" }, status: "completed", payment: { cardLast4: "7712", refNumber: "330987", paidAt: daysAgo(6) }, createdAt: daysAgo(6) },
  { code: "BI-48162", productId: "h1", productTitle: "هتل گرند بسفر", productType: "hotel", productImage: unsplash(IMG.hotelNight, 400), optionTitle: "اتاق دبل نمای بسفر", unitPrice: 12900000, quantity: 3, total: 38700000, date: daysAgo(-9), endDate: daysAgo(-12), customer: { name: "کاوه بهرامی", phone: "09190001122" }, status: "rejected", payment: { cardLast4: "0091", refNumber: "112233", paidAt: daysAgo(8) }, adminNote: "مبلغ واریزی با مبلغ سفارش مغایرت دارد.", createdAt: daysAgo(8) },
  { code: "BI-48151", productId: "p2", productTitle: "شام و شوی ترکی در کشتی بسفر", productType: "activity", productImage: unsplash(IMG.mosqueDusk, 400), optionTitle: "میز VIP کنار پنجره", unitPrice: 5200000, quantity: 2, total: 10400000, date: daysAgo(-2), customer: { name: "الهام صادقی", phone: "09381234567" }, status: "confirmed", payment: { cardLast4: "3345", refNumber: "908712", paidAt: daysAgo(10) }, createdAt: daysAgo(10) },
];

export const users: User[] = [
  { id: "u1", name: "مدیر سایت", phone: "09120000000", email: "admin@berimistanbul.com", role: "admin", createdAt: daysAgo(120), ordersCount: 0 },
  { id: "u2", name: "سارا محمدی", phone: "09121234567", role: "user", createdAt: daysAgo(30), ordersCount: 3 },
  { id: "u3", name: "علی رضایی", phone: "09351112233", email: "ali@example.com", role: "user", createdAt: daysAgo(22), ordersCount: 1 },
  { id: "u4", name: "حسین نوری", phone: "09127778899", role: "user", createdAt: daysAgo(10), ordersCount: 2 },
  { id: "u5", name: "نگار احمدی", phone: "09105556677", role: "user", createdAt: daysAgo(8), ordersCount: 1 },
  { id: "u6", name: "کاوه بهرامی", phone: "09190001122", role: "user", createdAt: daysAgo(4), ordersCount: 1, blocked: true },
];
