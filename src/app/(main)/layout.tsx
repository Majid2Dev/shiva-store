import Header from '@/components/layout/Header';
import MobileNavigation from '@/components/layout/MobileNavigation';
import Footer from '@/components/layout/Footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-[92px] md:pt-[178px]">{children}</main>
      <div className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0"><Footer /></div>
      <MobileNavigation />
    </>
  );
}
