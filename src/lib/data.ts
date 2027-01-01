import { CONTACT } from './brand';

export { IMG } from '@/lib/assets';

/* فقط دو دسته اصلی زنانه و مردانه؛ زیرمجموعه‌ها فقط از پنل می‌آیند و هاردکد نمی‌شوند. */
export const MENU: { name: string; items: string[] }[] = [
  { name: 'زنانه', items: [] },
  { name: 'مردانه', items: [] },
];

export const TRENDING = ['کاپشن پاییزه', 'مانتو پاییزه', 'ست بافت', 'شلوار مام استایل'];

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

export const POSTS: Post[] = [];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);

/* سوالات پرتکرار */
export const FAQ = [
  {
    q: 'چطور می‌توانم سفارشم را ثبت کنم؟',
    a: 'محصول، سایز و رنگ موردنظرت رو انتخاب کن و به سبد خرید اضافه کن؛ بعد با شماره موبایل وارد حساب کاربری شو، نشانی و روش ارسال رو ثبت کن و سفارش رو نهایی کن. درگاه پرداخت فعلاً فعال نیست و با ثبت سفارش مبلغی ازت دریافت نمی‌شه.',
  },
  {
    q: 'هزینه و زمان ارسال چقدر است؟',
    a: 'شرایط و هزینه ارسال به‌زودی اعلام می‌شود.',
  },
  {
    q: 'اگر سایز لباس مناسب نبود چه کنم؟',
    a: 'شرایط و روند مرجوعی به‌زودی اعلام می‌شود. برای پرسش درباره سفارش، با پشتیبانی Leeo در تماس باشید.',
  },
  {
    q: 'امکان پرداخت در محل وجود دارد؟',
    a: 'روش‌های پرداخت به‌زودی اعلام می‌شود.',
  },
  {
    q: 'چطور از موجود بودن سایزم مطمئن شوم؟',
    a: 'در صفحه هر محصول، سایزهای موجود پررنگ و سایزهای ناموجود کم‌رنگ نمایش داده می‌شوند. همچنین می‌توانی از پشتیبانی آنلاین بپرسی.',
  },
  {
    q: 'کیفیت دوخت محصولات چگونه تضمین می‌شود؟',
    a: 'جزئیات کیفیت و شرایط تعویض به‌زودی اعلام می‌شود.',
  },
];


export const BRANDS = ['Leeo'];

/* شبکه اجتماعی */

/* شعبه‌ها */
export const BRANCHES = [
  {
    name: 'فروشگاه آنلاین Leeo',
    status: 'باز',
    open: true,
    address: CONTACT.address,
    hours: CONTACT.hours,
    phone: CONTACT.phoneFa,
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

