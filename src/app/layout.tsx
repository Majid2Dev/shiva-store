import type { Metadata } from 'next';
import './globals.css';
import { siteUrl } from '@/lib/seo';
import { LOGOS, STORE_NAME } from '@/lib/brand';
import { GuestCartProvider } from '@/components/cart/GuestCart';
import { ShopProvider } from '@/components/cart/ShopProvider';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: STORE_NAME, template: '%s | ' + STORE_NAME },
  icons: { icon: LOGOS.header },
  description:
    'فروشگاه اینترنتی پوشاک لیو. مدل‌های زنانه و مردانه، کیف و کفش را ببینید و بر اساس سایز، رنگ و دسته‌بندی انتخاب کنید.',
};

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="overflow-x-hidden bg-[#f4f4f6] antialiased">
        <style
          dangerouslySetInnerHTML={{
            __html: `@font-face{font-family:'Lahzeh';src:url('${BASE_PATH}/fonts/Lahzeh-FaNumVF.ttf') format('truetype');font-weight:100 900;font-style:normal;font-display:swap}`,
          }}
        />
        <ShopProvider><GuestCartProvider>{children}</GuestCartProvider></ShopProvider>
      </body>
    </html>
  );
}
