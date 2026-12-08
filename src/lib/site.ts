export const site = {
  name: "بریم استانبول",
  nameEn: "BerimIstanbul",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  tagline: "رزرو آنلاین تور، تفریحات، هتل و اجاره خودرو در استانبول",
  description:
    "بریم استانبول؛ خرید آنلاین بلیط جاذبه‌های استانبول، تور کشتی بسفر، تور استانبول از تهران، رزرو هتل و اجاره خودرو با پشتیبانی فارسی‌زبان و پرداخت کارت به کارت.",
  phone: "021-91000000",
  phoneHref: "+982191000000",
  whatsapp: "905000000000",
  instagram: "berimistanbul",
  telegram: "berimistanbul",
  email: "info@berimistanbul.com",
  address: "تهران، خیابان ولیعصر — دفتر استانبول: شیشلی، استانبول",
  supportHours: "پشتیبانی تلفنی ۹ صبح تا ۹ شب، چت ۲۴ ساعته",
};
