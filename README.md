# شیوا استور — بازنویسی کامل قالب با Next.js

بازسازی کامل قالب فروشگاهی «شیوا استور» (RTL، فارسی) با **Next.js 15 (App Router) + TypeScript + Tailwind CSS**.
تمام تصاویر، فونت (Lahzeh FaNum) و محتوای فارسی از خود قالب اصلی برداشته شده‌اند.

نسخهٔ آنلاین (GitHub Pages): <https://majid2dev.github.io/shiva-store/>

## اجرا

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

در ریشه مخزن یک `Dockerfile` هست، پس اپ روی محیط‌های ابری (Cloud Run) هم با
`node server.js` و پورت `$PORT` بالا می‌آید. برای انتشار روی GitHub Pages هم
workflow در `.github/workflows/pages.yml` خروجی استاتیک را می‌سازد و همان زیرمسیر
`/shiva-store` را به‌عنوان base path می‌دهد.

## صفحات (۱۷ حالت قالب)

| مسیر | صفحه اصلی قالب |
| --- | --- |
| `/` | خانه کلاسیک (`index.html`) |
| `/home-editorial` | خانه ادیتوریال / لوک‌بوک (`index2.html`) |
| `/home-megamarket` | خانه مگامارکت (`index3.html`) |
| `/shop` | فروشگاه (`shop.html`) |
| `/category` | دسته‌بندی (`catgory.html`) |
| `/product` و `/product/[slug]` | محصول (`product.html`) |
| `/cart` | سبد خرید (`cart.html`) |
| `/checkout` | تسویه حساب چهار مرحله‌ای (`checkout.html`) |
| `/dashboard` | داشبورد کاربری (`dashboard.html`) |
| `/authentication` | ورود / ثبت‌نام (`authentication.html`) |
| `/about` | درباره ما (`about.html`) |
| `/contact` | تماس با ما (`contact.html`) |
| `/policies` | سیاست‌ها و قوانین (`policies.html`) |
| `/blog` | وبلاگ (`weblog.html`) |
| `/blog/[slug]` | تک نوشته (`single-post.html`) |
| `/503` | نگهداری موقت (`503.html`) |
| هر مسیر ناشناس | خطای ۴۰۴ (`404.html`) |

## ساختار

```
app/
  (main)/            همه صفحات دارای هدر و فوتر
  authentication/    صفحه ورود بدون هدر/فوتر (مثل قالب)
components/
  Header, Footer, cards, ui, ProductDetail, ShopBody, ...
lib/
  data.ts            تمام داده‌های قالب (محصولات، مقالات، شعبه‌ها…)
  format.ts          ارقام و جداکننده هزارگان فارسی
public/
  fonts/Lahzeh-FaNumVF.ttf
  images/{products,banners,instagram,blog,site}
```

## حالت‌های تعاملی پیاده‌سازی‌شده

جستجوی زنده با دراپ‌داون و پیشنهادها، مگا‌منوی دسکتاپ، دراوِر موبایل،
دراپ‌داون و شیت سبد خرید، مودال ورود/ثبت‌نام سه‌مرحله‌ای، اسلایدر بنر،
شمارش معکوس، آکاردئون سوالات، فیلتر و مرتب‌سازی فروشگاه، سوییچ نمایش گرید/لیست،
انتخاب رنگ و سایز با اعتبارسنجی، تب‌های توضیحات/نظرات/پرسش، گالری محصول،
ستپر تعداد، کد تخفیف، مراحل تسویه حساب، ست‌ساز، کارت هدیه، تب‌های داشبورد،
فهرست مطالب سیاست‌ها، دسته‌بندی و جستجوی وبلاگ و توست «به سبد اضافه شد».
