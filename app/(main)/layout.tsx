import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-[92px] md:pt-[178px]">{children}</main>
      <Footer />
    </>
  );
}
