import type { Metadata, Viewport } from 'next';
import './globals.css';
import { siteUrl } from '@/lib/seo';
import { LOGOS, STORE_NAME } from '@/lib/brand';
import { GuestCartProvider } from '@/components/cart/GuestCart';
import { ShopProvider } from '@/components/cart/ShopProvider';
import { CustomerSessionProvider } from '@/components/account/CustomerSession';
import PwaWorker from '@/components/layout/PwaWorker';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: STORE_NAME, template: '%s | ' + STORE_NAME },
  icons: { icon: LOGOS.header, apple: BASE_PATH + '/pwa/icon-180.png' },
  description:
    'فروشگاه اینترنتی پوشاک لیو. مدل‌های زنانه و مردانه، کیف و کفش را ببینید و بر اساس سایز، رنگ و دسته‌بندی انتخاب کنید.',
};

export const viewport: Viewport = { themeColor: '#f4f4f6' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="overflow-x-hidden bg-[#f4f4f6] antialiased">
        <style
          dangerouslySetInnerHTML={{
            __html: `@font-face{font-family:'Lahzeh';src:url('${BASE_PATH}/fonts/Lahzeh-FaNumVF.ttf') format('truetype');font-weight:100 900;font-style:normal;font-display:swap}`,
          }}
        />
        <CustomerSessionProvider><ShopProvider><GuestCartProvider>{children}</GuestCartProvider></ShopProvider></CustomerSessionProvider>
        <PwaWorker />
      </body>
    </html>
  );
}
