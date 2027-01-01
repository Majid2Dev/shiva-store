import { IMG } from '@/lib/assets';

export type Badge = 'new' | 'sale' | 'best';

export interface Product {
  id: number;
  slug: string;
  name: string;
  brand: string;
  code: string;
  cat: string;
  group: string;
  price: number;
  discount: number;
  stock: number;
  rating: number;
  reviews: number;
  badge?: Badge;
  badges?: Badge[];
  img: string;
  gallery?: string[];
  simpleCartVariantId?: string;
  collectionVariantId?: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  material: string;
  season: string;
  desc: string;
  live?: { variantId?: string; selection?: string; available: boolean; priceIrr?: string; originalIrr?: string; offerEnd?: number };
}

/* محصولات نمونه حالت پیش‌نمایش — فقط پوشاک زنانه و مردانه */
export const PRODUCTS: Product[] = [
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
    id: 7,
    slug: 'set-baft-zanane',
    name: 'ست بافت زنانه کرم',
    brand: 'فروشگاه لیو',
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
    group: 'هودی و سویشرت',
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
    name: 'مانتو پاییزه کرم فروشگاه لیو',
    brand: 'فروشگاه لیو',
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
      'مانتو پاییزه کرم فروشگاه لیو با پارچه کرپ درجه یک و دوخت ظریف، انتخابی ایده‌آل برای روزهای خنک پاییز است. طراحی مینیمال و برش مدرن این مانتو باعث می‌شود به‌راحتی با انواع شومیز، شلوار و شال ست شود.',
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
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const FEATURE = PRODUCTS.find((p) => p.slug === 'manto-paeizi-kerm') ?? PRODUCTS[0]; // مانتو پاییزه — صفحه محصول

/* منوی مگا منوی هدر */
