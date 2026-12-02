import type { Metadata } from 'next';
import './globals.css';
import { ShopProvider } from '@/components/ShopProvider';

export const metadata: Metadata = {
  title: 'شیوا استور | فروشگاه پوشاک',
  description:
    'قالب فروشگاهی شیوا استور؛ سه حال‌وهوای متفاوت برای صفحه اصلی و ۱۴ صفحه داخلی، کاملاً راست‌چین و بازنویسی‌شده با Next.js.',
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
        <ShopProvider>{children}</ShopProvider>
      </body>
    </html>
  );
}
