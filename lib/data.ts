/* ------------------------------------------------------------------
   داده‌های قالب شیوا استور — تمام محتوای صفحات در همین فایل متمرکز است
   ------------------------------------------------------------------ */

export const IMG = {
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

export type Badge = 'new' | 'sale' | 'best';

export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  code: string;
  cat: 'زنانه' | 'مردانه' | 'بچگانه' | 'کفش' | 'اکسسوری';
  group: string;
  price: number;
  discount: number;
  stock: number;
  rating: number;
  reviews: number;
  badge?: Badge;
  img: string;
  gallery?: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  material: string;
  season: string;
  desc: string;
}

/* ۱۲ محصول فروشگاه — برگرفته از خود قالب */
export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'kapshan-panda-koodak',
    name: 'کاپشن سفید پاندا (کودک)',
    brand: 'پاندا',
    code: '۱۲۳',
    cat: 'بچگانه',
    group: 'بچگانه',
    price: 989900,
    discount: 0,
    stock: 4,
    rating: 5,
    reviews: 124,
    badge: 'new',
    img: IMG.panda,
    colors: [
      { name: 'مشکی', hex: '#1a1a1a' },
      { name: 'سفید', hex: '#f4f4f4' },
    ],
    sizes: ['S', 'M', 'L'],
    material: 'پشمی',
    season: 'زمستان',
    desc: 'کاپشن زمستانی گرم و سبک مناسب کودکان.',
  },
  {
    id: 2,
    slug: 'kapshan-ghermez-koodak',
    name: 'کاپشن بچگانه قرمز',
    brand: 'پاندا',
    code: '۱۲۴',
    cat: 'بچگانه',
    group: 'بچگانه',
    price: 1164600,
    discount: 15,
    stock: 2,
    rating: 4,
    reviews: 87,
    badge: 'sale',
    img: IMG.blouse,
    colors: [
      { name: 'قرمز', hex: '#d02542' },
      { name: 'زرشکی', hex: '#b01d38' },
      { name: 'سرخابی', hex: '#e0344c' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: 'پشمی',
    season: 'زمستان',
    desc: 'کاپشن قرمز ضد آب با دوخت ظریف.',
  },
  {
    id: 3,
    slug: 'kot-jin-panida',
    name: 'کت جین پانیدا',
    brand: 'پانیدا',
    code: '۳۱۱۵۵',
    cat: 'زنانه',
    group: 'کت و مانتو',
    price: 3499000,
    discount: 0,
    stock: 12,
    rating: 5,
    reviews: 241,
    badge: 'best',
    img: IMG.knit,
    colors: [
      { name: 'سرمه‌ای', hex: '#1d2d4f' },
      { name: 'آبی', hex: '#2b3f6b' },
      { name: 'نیلی', hex: '#16203a' },
      { name: 'مشکی', hex: '#0e1526' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: 'جین',
    season: 'پاییز',
    desc: 'کت جین کلاسیک با برش مدرن.',
  },
  {
    id: 4,
    slug: 'saband-fantazi',
    name: 'سابند فانتزی (کودک)',
    brand: 'فانتزی',
    code: '۲۲۱۰',
    cat: 'بچگانه',
    group: 'بچگانه',
    price: 120000,
    discount: 0,
    stock: 20,
    rating: 4,
    reviews: 54,
    img: IMG.hoodie,
    colors: [
      { name: 'طوسی', hex: '#8a8a8a' },
      { name: 'نقره‌ای', hex: '#b5b5b5' },
      { name: 'روشن', hex: '#d5d5d5' },
    ],
    sizes: ['S', 'M'],
    material: 'نخی',
    season: 'بهار',
    desc: 'سابند فانتزی با طرح‌های شاد.',
  },
  {
    id: 5,
    slug: 'pirahan-orousaki',
    name: 'پیراهن عروسکی سرمه‌ای',
    brand: 'نیلگون',
    code: '۸۸',
    cat: 'بچگانه',
    group: 'بچگانه',
    price: 799900,
    discount: 0,
    stock: 8,
    rating: 4,
    reviews: 68,
    badge: 'new',
    img: IMG.shirt,
    colors: [
      { name: 'سرمه‌ای', hex: '#1d2440' },
      { name: 'آبی تیره', hex: '#2a335c' },
    ],
    sizes: ['S', 'M', 'L'],
    material: 'نخی',
    season: 'بهار',
    desc: 'پیراهن عروسکی سرمه‌ای نخی.',
  },
  {
    id: 6,
    slug: 'shalvar-jin-abi',
    name: 'شلوار جین آبی (کودک)',
    brand: 'نیلگون',
    code: '۹۰',
    cat: 'بچگانه',
    group: 'پچگانه',
    price: 799900,
    discount: 0,
    stock: 15,
    rating: 4,
    reviews: 92,
    img: IMG.mom,
    colors: [
      { name: 'آبی', hex: '#3f5e8a' },
      { name: 'نیلی', hex: '#2a466b' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: 'جین',
    season: 'پاییز',
    desc: 'شلوار جین آبی با فیت راحت.',
  },
  {
    id: 7,
    slug: 'set-baft-zanane',
    name: 'ست بافت زنانه کرم',
    brand: 'شیوا استور',
    code: '۵۵۰',
    cat: 'زنانه',
    group: 'بافت و پلیور',
    price: 1250000,
    discount: 0,
    stock: 6,
    rating: 5,
    reviews: 143,
    img: IMG.set,
    colors: [
      { name: 'کرم', hex: '#d9c9b8' },
      { name: 'شتری', hex: '#b09a7d' },
    ],
    sizes: ['M', 'L', 'XL'],
    material: 'پشمی',
    season: 'پاییز',
    desc: 'ست بافت کرم نرم و گرم.',
  },
  {
    id: 8,
    slug: 'hoodi-meshki-golbaf',
    name: 'هودی مشکی گلباف',
    brand: 'گلباف',
    code: '۷۷',
    cat: 'مردانه',
    group: 'بچگانه',
    price: 850000,
    discount: 20,
    stock: 10,
    rating: 5,
    reviews: 167,
    badge: 'sale',
    img: IMG.panda,
    colors: [
      { name: 'مشکی', hex: '#1a1a1a' },
      { name: 'دودی', hex: '#3a3a3a' },
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    material: 'پلی‌استر',
    season: 'زمستان',
    desc: 'هودی مشکی با پارچه عالی.',
  },
  {
    id: 9,
    slug: 'manto-paeizi-kerm',
    name: 'مانتو پاییزه کرم شیوا استور',
    brand: 'شیوا استور',
    code: 'PD-۱۶۰',
    cat: 'زنانه',
    group: 'کت و مانتو',
    price: 2100000,
    discount: 28,
    stock: 5,
    rating: 5,
    reviews: 198,
    badge: 'sale',
    img: IMG.blouse,
    gallery: [IMG.blouse, IMG.panda, IMG.hoodie, IMG.knit, IMG.shirt],
    colors: [
      { name: 'کرم', hex: '#d9c9b8' },
      { name: 'مشکی', hex: '#1a1a1a' },
      { name: 'سرمه‌ای', hex: '#1d2440' },
      { name: 'عنابی', hex: '#5a2a2a' },
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'کرپ ممتاز',
    season: 'پاییز / بهار',
    desc:
      'مانتو پاییزه کرم شیوا استور با پارچه کرپ درجه یک و دوخت ظریف، انتخابی ایده‌آل برای روزهای خنک پاییز است. طراحی مینیمال و برش مدرن این مانتو باعث می‌شود به‌راحتی با انواع شومیز، شلوار و شال ست شود.',
  },
  {
    id: 10,
    slug: 'shomiz-linen-zara',
    name: 'شومیز لینن زارا عنابی',
    brand: 'زارا',
    code: '۵۲۴',
    cat: 'زنانه',
    group: 'تاپ و بلوز',
    price: 1499000,
    discount: 65,
    stock: 3,
    rating: 4,
    reviews: 76,
    badge: 'sale',
    img: IMG.knit,
    colors: [
      { name: 'عنابی', hex: '#5a2a2a' },
      { name: 'زرشکی', hex: '#7a4040' },
    ],
    sizes: ['S', 'M', 'L'],
    material: 'کتان',
    season: 'تابستان',
    desc: 'شومیز لینن عنابی پاییزی.',
  },
  {
    id: 11,
    slug: 'kafsh-varzeshi-nike',
    name: 'کفش ورزشی نایک',
    brand: 'نایک',
    code: '۹۰۱',
    cat: 'کفش',
    group: 'کفش و کتانی',
    price: 2850000,
    discount: 0,
    stock: 18,
    rating: 5,
    reviews: 312,
    badge: 'best',
    img: IMG.hoodie,
    colors: [
      { name: 'مشکی', hex: '#1a1a1a' },
      { name: 'سفید', hex: '#f4f4f4' },
      { name: 'قرمز', hex: '#d02542' },
    ],
    sizes: ['۳۸', '۳۹', '۴۰', '۴۱', '۴۲'],
    material: 'پلی‌استر',
    season: 'بهار',
    desc: 'کفش ورزشی با کفی طبی.',
  },
  {
    id: 12,
    slug: 'kif-charm-zanane',
    name: 'کیف چرم زنانه قهوه‌ای',
    brand: 'چرم مشهد',
    code: '۱۲۲',
    cat: 'زنانه',
    group: 'کیف و اکسسوری',
    price: 1890000,
    discount: 10,
    stock: 0,
    rating: 5,
    reviews: 89,
    img: IMG.shirt,
    colors: [
      { name: 'قهوه‌ای', hex: '#8a5a3a' },
      { name: 'عسلی', hex: '#3a2a1a' },
    ],
    sizes: ['M'],
    material: 'چرم',
    season: 'پاییز',
    desc: 'کیف چرم طبیعی کلاسیک.',
  },
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const FEATURE = PRODUCTS[8]; // مانتو پاییزه — صفحه محصول

/* منوی مگا منوی هدر */
export const MENU: { name: string; items: string[] }[] = [
  { name: 'زنانه', items: ['مانتو و پالتو', 'شومیز و بلوز', 'شلوار و سرهمی', 'کت و شلوار', 'تیشرت و بلوز'] },
  { name: 'مردانه', items: ['پوشاک مردانه', 'کفش و کتانی', 'کیف مردانه', 'اکسسوری', 'تیشرت'] },
  { name: 'بچگانه', items: ['پوشاک دخترانه', 'پوشاک پسرانه', 'کفش بچگانه', 'اسباب‌بازی', 'سرهمی'] },
  { name: 'کفش و صندل', items: ['صندل زنانه', 'صندل مردانه', 'کفش روزمره', 'کتانی ورزشی', 'بوت و نیم‌بوت'] },
  { name: 'خانه و آشپزخانه', items: ['سرویس قابلمه', 'ظروف پذیرایی', 'لوازم برقی', 'سرویس خواب', 'دکوراسیون'] },
  { name: 'بهداشتی و مراقبتی', items: ['مراقبت پوست', 'مراقبت مو', 'عطر و ادکلن', 'لوازم آرایش', 'بهداشت دهان'] },
];

/* پیشنهادهای جستجو */
export const SEARCH_SUGGESTIONS = [
  { t: 'کاپشن زنانه', c: 'پوشاک زنانه' },
  { t: 'کاپشن بچگانه قرمز', c: 'پوشاک کودک' },
  { t: 'کت جین', c: 'پوشاک زنانه' },
  { t: 'کفش ورزشی نایک', c: 'کفش و صندل' },
  { t: 'ست بافت کرم', c: 'پوشاک زنانه' },
  { t: 'شلوار جین آبی', c: 'شلوار' },
  { t: 'پیراهن عروسکی', c: 'پوشاک کودک' },
  { t: 'هودی مشکی', c: 'پوشاک مردانه' },
];

export const TRENDING = ['کاپشن پاییزه', 'مانتو پاییزه', 'ست بافت', 'شلوار مام استایل', 'کفش ورزشی'];

/* نوشته‌های وبلاگ */
export interface Post {
  id: number;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  initial: string;
  avatarTone: string;
  date: string;
  readTime: number;
  views: number;
  comments: number;
  tags: string[];
  img: string;
}

export const POSTS: Post[] = [
  {
    id: 1,
    slug: 'layering-paeiz',
    category: 'مد و استایل',
    title: 'هرلایه‌بندی در پاییز؛ چگونه چند لایه بپوشیم و همچنان خوش‌استایل بمانیم؟',
    excerpt:
      'لایه‌بندی فقط روی هم پوشیدن چند لباس نیست؛ هنر ترکیب بافت، رنگ و تناسب است. در این راهنما یاد می‌گیرید لایه‌های پاییزی را طوری بچینید که هم گرم بمانید و هم خوش‌استایل.',
    author: 'نگار محمدی',
    initial: 'ن',
    avatarTone: '#e06d69',
    date: '۱۲ مهر ۱۴۰۵',
    readTime: 8,
    views: 14400,
    comments: 24,
    tags: ['لایه‌بندی', 'پاییز', 'استایل'],
    img: IMG.blog11,
  },
  {
    id: 2,
    slug: 'rahnamaye-size',
    category: 'راهنمای خرید',
    title: 'راهنمای کامل انتخاب سایز مانتو',
    excerpt:
      'همه چیز درباره اندازه‌گیری دقیق اندام، خواندن جدول سایزبرندی و پرهیز از رایج‌ترین اشتباهات هنگام خرید اینترنتی مانتو.',
    author: 'لیلا احمدی',
    initial: 'ل',
    avatarTone: '#c94459',
    date: '۸ مهر ۱۴۰۵',
    readTime: 6,
    views: 9800,
    comments: 12,
    tags: ['سایز', 'خرید اینترنتی'],
    img: IMG.blog15,
  },
  {
    id: 3,
    slug: 'posht-sahne-aksasi',
    category: 'پشت صحنه',
    title: 'پشت صحنه عکاسی کالکشن جدید',
    excerpt:
      'روایتی از یک روز کامل در لوکیشن عکاسی کالکشن پاییزه؛ از انتخاب نور تا لحظات خنده‌دار میان عکس‌برداری.',
    author: 'سام راد',
    initial: 'س',
    avatarTone: '#8a6f5c',
    date: '۵ مهر ۱۴۰۵',
    readTime: 5,
    views: 7600,
    comments: 8,
    tags: ['عکاسی', 'کالکشن'],
    img: IMG.blog13,
  },
  {
    id: 4,
    slug: 'parche-shenasi',
    category: 'پارچه‌شناسی',
    title: 'بهترین پارچه برای مانتوی پاییزی',
    excerpt:
      'کرپ، کتان، جین یا پشمی؟ هر پارچه رفتار متفاوتی دارد. در این مقاله تفاوت‌ها را می‌شناسید تا خرید اشتباه نکنید.',
    author: 'مریم کاظمی',
    initial: 'م',
    avatarTone: '#b08968',
    date: '۲ مهر ۱۴۰۵',
    readTime: 3,
    views: 6200,
    comments: 5,
    tags: ['پارچه', 'مانتو'],
    img: IMG.blog14,
  },
  {
    id: 5,
    slug: 'rahnama-set-manto',
    category: 'راهنمای خرید',
    title: 'راهنمای خرید ست مانتو و شلوار تابستانی',
    excerpt:
      'چطور ستی انتخاب کنیم که هم در مهمانی و هم در محیط کار قابل استفاده باشد؛ با نکته‌های رنگ و جنس پارچه.',
    author: 'لیلا احمدی',
    initial: 'ل',
    avatarTone: '#c94459',
    date: '۲۸ شهریور ۱۴۰۵',
    readTime: 5,
    views: 8400,
    comments: 9,
    tags: ['ست', 'تابستان'],
    img: IMG.blog12,
  },
  {
    id: 6,
    slug: 'set-kardan-rang',
    category: 'مد و استایل',
    title: 'ست کردن رنگ‌ها: اصول اولیه',
    excerpt:
      'چرخه رنگ، ترکیب‌های مکمل و هم‌خانواده؛ قواعد ساده‌ای که استایل شما را حرفه‌ای می‌کنند.',
    author: 'نگار محمدی',
    initial: 'ن',
    avatarTone: '#e06d69',
    date: '۲۵ شهریور ۱۴۰۵',
    readTime: 9,
    views: 11300,
    comments: 17,
    tags: ['رنگ', 'ست کردن', 'استایل'],
    img: IMG.blog17,
  },
  {
    id: 7,
    slug: 'krop-kot',
    category: 'مد و استایل',
    title: 'کت کراپ چیست و چطور آن را استایل کنیم؟',
    excerpt:
      'کت کراپ یکی از ترندهای چند فصل اخیر است؛ اما با چه اندامی و با چه شلواری بهترین نتیجه را می‌دهد؟',
    author: 'نگار محمدی',
    initial: 'ن',
    avatarTone: '#e06d69',
    date: '۲۰ شهریور ۱۴۰۵',
    readTime: 4,
    views: 6900,
    comments: 6,
    tags: ['کت کراپ', 'ترند'],
    img: IMG.blog16,
  },
  {
    id: 8,
    slug: 'dastan-ma',
    category: 'پشت صحنه',
    title: 'داستان ما: از کارگاه کوچک تا برند',
    excerpt: 'روایت صادقانه مسیر شیوا استور از یک کارگاه دو نفره تا برندی که امروز می‌بینید.',
    author: 'سام راد',
    initial: 'س',
    avatarTone: '#8a6f5c',
    date: '۱۵ شهریور ۱۴۰۵',
    readTime: 10,
    views: 9400,
    comments: 21,
    tags: ['داستان برند'],
    img: IMG.blog13,
  },
  {
    id: 9,
    slug: 'otoo-keshi',
    category: 'آموزش',
    title: 'اتوکشی حرفه‌ای در خانه',
    excerpt:
      'تنظیم دما بر اساس جنس پارچه، تکنیک‌های اتوکشی مانتو و رفع چروک‌های سرسخت.',
    author: 'مریم کاظمی',
    initial: 'م',
    avatarTone: '#b08968',
    date: '۱۰ شهریور ۱۴۰۵',
    readTime: 5,
    views: 5800,
    comments: 4,
    tags: ['اتوکشی', 'نگهداری'],
    img: IMG.blog14,
  },
  {
    id: 10,
    slug: 'kolekshan-zemestan',
    category: 'اخبار',
    title: 'کالکشن زمستان رونمایی شد',
    excerpt: 'پیش‌نمایشی از آیتم‌های زمستانی که به‌زودی در فروشگاه موجود می‌شوند.',
    author: 'تیم شیوا استور',
    initial: 'ش',
    avatarTone: '#1d2d4f',
    date: '۵ شهریور ۱۴۰۵',
    readTime: 4,
    views: 10600,
    comments: 11,
    tags: ['کالکشن', 'زمستان'],
    img: IMG.blog12,
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

/* دسته‌بندی‌های دایره‌ای صفحه ادیتوریال */
export const CIRCLES = [
  { n: 'جدیدترین‌ها', c: '۱۴۸', img: IMG.ig8, live: true },
  { n: 'بافت و پلیور', c: '۹۶', img: IMG.knit },
  { n: 'مانتو و پالتو', c: '۱۲۴', img: IMG.ig3 },
  { n: 'ست‌های رسمی', c: '۴۲', img: IMG.ig4 },
  { n: 'تاپ و بلوز', c: '۸۸', img: IMG.blouse },
  { n: 'شلوار', c: '۷۳', img: IMG.mom },
  { n: 'بچگانه', c: '۱۰۲', img: IMG.panda },
  { n: 'نوزادی', c: '۵۱', img: IMG.set },
  { n: 'تونیک', c: '۳۶', img: IMG.ig6 },
  { n: 'گلدوزی‌شده', c: '۲۸', img: IMG.ig5 },
];

/* سوالات پرتکرار */
export const FAQ = [
  {
    q: 'چطور می‌توانم سفارشم را ثبت کنم؟',
    a: 'کافیه محصول مورد نظرت رو انتخاب کنی، سایز و رنگ دلخواهت رو بزنی و دکمه «افزودن به سبد خرید» رو بزنی؛ بعد در چند قدم ساده پرداخت می‌کنی و سفارشت ثبت می‌شه.',
  },
  {
    q: 'هزینه و زمان ارسال چقدر است؟',
    a: 'ارسال به گرگان و گنبد با پیک همان‌روز انجام می‌شود و برای سایر شهرها ۲ تا ۴ روز کاری است. خرید بالای ۵۰۰ هزار تومان ارسال رایگان دارد.',
  },
  {
    q: 'اگر سایز لباس مناسب نبود چه کنم؟',
    a: 'تا ۷ روز بدون قید و شرط می‌توانی کالا را مرجوع یا تعویض کنی؛ کافی است بسته‌بندی سالم باشد و با پشتیبانی تماس بگیری.',
  },
  {
    q: 'امکان پرداخت در محل وجود دارد؟',
    a: 'بله، برای شهرهای گرگان، گنبد و ساری امکان پرداخت در محل و تحویل حضوری فراهم است.',
  },
  {
    q: 'چطور از موجود بودن سایزم مطمئن شوم؟',
    a: 'در صفحه هر محصول، سایزهای موجود پررنگ و سایزهای ناموجود کم‌رنگ نمایش داده می‌شوند. همچنین می‌توانی از پشتیبانی آنلاین بپرسی.',
  },
  {
    q: 'کیفیت دوخت محصولات چگونه تضمین می‌شود؟',
    a: 'هر قطعه پیش از ارسال، در کارگاه ما کنترل کیفیت سه‌مرحله‌ای می‌شود؛ اگر ایرادی دیدی، تعویض رایگان انجام می‌شود.',
  },
];

/* نظرات مشتریان */
export const TESTIMONIALS = [
  {
    t: '« سومین خریده از شیوا استور و هر سه بار راضی بودم. واقعاً فرق کیفیت رو با بقیه فروشگاه‌ها حس می‌کنی. »',
    product: 'پیراهن عروسکی سرمه‌ای کد ۸۸',
  },
  {
    t: '« ست بافت کرم رو خریدم، خیلی نرم و لطیفه. برای پاییز عالیه! ارسال هم کاملاً رایگان بود. »',
    product: 'ست بافت زنانه کرم کد ۵۵۰',
  },
  {
    t: '« برای دخترم کاپشن گرفتم، جنس و دوخت فوق‌العاده! قیمتش هم نسبت به بازار خیلی مناسب‌تربود. »',
    product: 'کاپشن بچگانه قرمز کد ۱۲۴',
  },
  {
    t: '« پشتیبانی خیلی خوب راهنماییم کرد که چه سایزی بردارم. قد شلوار دقیقاً اندازه بود. »',
    product: 'شلوار مام‌استایل کد ۹۰',
  },
  {
    t: '« بسته‌بندی خیلی شیک بود، انگار هدیه گرفته باشی. بافتش هم پرز نمی‌ده. »',
    product: 'پلیور بافت یقه‌دار کد ۱۴۳',
  },
  {
    t: '« کت جین پانیدا دوخت تمیزی داره و فرمش کاملاً اندازه‌ست. حتماً دوباره خرید می‌کنم. »',
    product: 'کت جین پانیدا کد ۳۱۱۵۵',
  },
];

export const BRANDS = [
  'PANIDA',
  'Niloo',
  'MAHOOR',
  'rosa.',
  'ARTA',
  'Viona',
  'DORNA',
  'kian kids',
  'AVIN',
  'Tara&Co',
  'SETAREH',
  'ilia',
];

/* شبکه اجتماعی */
export const INSTAGRAM = [
  { img: IMG.ig1, likes: '۲,۳۴۰', comments: '۴۸', cap: 'ست پاییزی کرم و قهوه‌ای؛ ساده ولی چشم‌نواز 🍂' },
  { img: IMG.ig2, likes: '۱,۸۷۵', comments: '۳۲', cap: 'مانتو کرم پاییزه؛ همون که همه دنبالش بودید!' },
  { img: IMG.ig3, likes: '۳,۱۲۰', comments: '۶۷', cap: 'جزئیات بافت‌های دست‌دوز فصل جدید 🧶' },
  { img: IMG.ig4, likes: '۹۸۰', comments: '۲۱', cap: 'استایل روزمره با شومیز لینن زارا' },
  { img: IMG.ig5, likes: '۲,۵۴۰', comments: '۵۴', cap: 'عنابی، رنگ امسال پاییزه! جرئت داری؟' },
  { img: IMG.ig6, likes: '۱,۴۳۰', comments: '۲۹', cap: 'کپسول واردروب هفته دوم مهر' },
  { img: IMG.ig7, likes: '۲,۰۱۵', comments: '۴۰', cap: 'پشت صحنه عکاسی کالکشن پاییزه 📸' },
  { img: IMG.ig8, likes: '۱,۶۶۰', comments: '۳۵', cap: 'ست مادر و دختر؛ به‌زودی در شیوا استور!' },
];

/* شعبه‌ها */
export const BRANCHES = [
  {
    name: 'شعبه مرکزی گرگان',
    status: 'باز',
    open: true,
    address: 'گلستان، گرگان، بلوار خلیج‌فارس، مرکز خرید شیوا استور',
    hours: 'شنبه تا پنجشنبه ۹ تا ۲۱',
    phone: '۰۱۷۹۱۵۱۳۲۰۴',
  },
  {
    name: 'شعبه گنبد کاووس',
    status: 'باز',
    open: true,
    address: 'گلستان، گنبد کاووس، خیابان امام خمینی، پاساژ آفتاب',
    hours: 'شنبه تا پنجشنبه ۹ تا ۲۰',
    phone: '۰۱۷۳۳۲۲۴۴۵۵',
  },
  {
    name: 'شعبه ساری',
    status: 'تعطیل',
    open: false,
    address: 'مازندران، ساری، خیابان فرهنگ، مجتمع تالار',
    hours: 'جمعه‌ها تعطیل — شنبه تا پنجشنبه ۱۰ تا ۲۰',
    phone: '۰۱۱۳۳۳۴۴۵۵۶',
  },
];


/* ------------------------------------------------------------------
   وقتی اپ زیر یک زیرمسیر منتشر می‌شود (مثل GitHub Pages) همه مسیرهای
   تصویر با همان پیشوند بازنویسی می‌شوند.
   ------------------------------------------------------------------ */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
if (BASE_PATH) {
  const table = IMG as unknown as Record<string, string>;
  for (const key of Object.keys(table)) {
    if (!table[key].startsWith('http')) table[key] = `${BASE_PATH}${table[key]}`;
  }
}
