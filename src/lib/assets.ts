/* ------------------------------------------------------------------
   داده‌های قالب فروشگاه لیو — تمام محتوای صفحات در همین فایل متمرکز است
   ------------------------------------------------------------------ */

const RAW_IMG = {
  // محصولات
  panda: '/images/products/thumb_B88D2A43-BA5F-4360-8817-99752E982815_1791277382.png',
  blouse: '/images/products/thumb_DSC01886_1791281696.jpg',
  knit: '/images/products/thumb_DSC01928_1791285818.jpg',
  hoodie: '/images/products/thumb_DSC01933_1791285984.jpg',
  shirt: '/images/products/thumb_DSC01989_1791289653.jpg',
  mom: '/images/products/thumb_DSC02020_1791289529.jpg',
  set: '/images/products/thumb_F2C75C64-D81E-487A-B1AF-8CAA4EE31354_1791276163.png',

  // بنرها
  slide1: '/images/banners/orginal_17906597822415.jpg',
  slide2: '/images/banners/orginal_17885848507739.jpg',
  slide3: '/images/banners/orginal_17901627422600.jpg',
  slide4: '/images/banners/orginal_17898153703920.jpg',
  tileTrend: '/images/banners/tile-trend.jpg',
  tileSport: '/images/banners/tile-sport.jpg',
  tilePlus: '/images/banners/tile-plus.jpg',
  tileEconomy: '/images/banners/tile-economy.jpg',
  todayOffers: '/images/banners/today-offers.jpg',

  // تصاویر سایت
  map: '/images/site/map.jpg',
  storeFront: '/images/site/store-front.jpg',
  atelier: '/images/site/atelier.webp',
  niloo: '/images/site/niloo.webp',
  showroom: '/images/site/showroom.jpg',
  interior: '/images/site/interior.webp',
  bale: '/images/site/bale.png',

  // اینستاگرام
  ig1: '/images/instagram/1.jpg',
  ig2: '/images/instagram/2.jpg',
  ig3: '/images/instagram/3.jpg',
  ig4: '/images/instagram/4.jpg',
  ig5: '/images/instagram/5.jpg',
  ig6: '/images/instagram/6.jpg',
  ig7: '/images/instagram/7.jpg',
  ig8: '/images/instagram/8.webp',

  // وبلاگ
  blog11: '/images/blog/11.webp',
  blog12: '/images/blog/orginal_17861658892544.jpg',
  blog13: '/images/blog/orginal_17868579851491.jpg',
  blog14: '/images/blog/orginal_17883517757050.jpg',
  blog15: '/images/blog/orginal_17901474298501.jpg',
  blog16: '/images/blog/orginal_17904895386733.jpg',
  blog17: '/images/blog/orginal_17907462391735.jpg',
};

/* وقتی اپ زیر یک زیرمسیر منتشر می‌شود (مثل GitHub Pages) همه مسیرهای تصویر
   پیشوند همان زیرمسیر را می‌گیرند. این کار باید همین‌جا انجام شود، پیش از آن که
   PRODUCTS و POSTS از IMG کپی بگیرند. */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const IMG = Object.fromEntries(
  Object.entries(RAW_IMG).map(([key, src]) => [key, `${BASE_PATH}${src}`]),
) as unknown as typeof RAW_IMG;
