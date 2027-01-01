export const STORE_NAME = 'فروشگاه لیو';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const LOGOS = {
  header: basePath + '/logos/Leeo-Website-Header-880x400.png',
  square: basePath + '/logos/Leeo-Instagram-Profile-320x320.jpg',
};

export const CONTACT = {
  phone: '09012562994',
  phoneFa: '۰۹۰۱۲۵۶۲۹۹۴',
  phoneHref: 'tel:+989012562994',
  email: 'Info@Leeo.ir',
  emailHref: 'mailto:Info@Leeo.ir',
  hours: 'شنبه تا پنجشنبه، ۹ صبح تا ۲۰',
  address: 'فعلاً فقط آنلاین هستیم؛ به‌زودی لوکیشن دفتر را اعلام می‌کنیم',
  instagram: 'https://www.instagram.com/leeo.collection.ir',
  instagramId: '@leeo.collection.ir',
  telegram: 'https://t.me/LeeoCollection',
  bale: 'https://ble.ir/leeocollection',
  rubika: 'https://rubika.ir/LeeoCollection',
} as const;
