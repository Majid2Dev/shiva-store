const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** ارقام لاتین را به فارسی تبدیل می‌کند */
export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

/** عدد را با جداکننده هزارگان فارسی برمی‌گرداند */
export function faNum(value: number): string {
  const grouped = Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  return toFa(grouped);
}

/** قیمت + واحد تومان */
export function faPrice(value: number): string {
  return `${faNum(value)} تومان`;
}

/** قیمت قبل از تخفیف را از درصد تخفیف حساب می‌کند */
export function oldPrice(price: number, discount: number): number {
  if (!discount) return price;
  return Math.round(price / (1 - discount / 100) / 1000) * 1000;
}
export function formatRetailToman(irr: string) {
  const value = BigInt(irr);
  const quotient = value / BigInt(10);
  const remainder = value % BigInt(10);
  const whole = new Intl.NumberFormat('fa-IR').format(quotient);
  return remainder ? whole + '٫' + toFa(remainder.toString()) : whole;
}
