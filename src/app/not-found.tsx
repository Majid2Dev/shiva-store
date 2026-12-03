import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { NotFoundCard } from '@/components/layout/NotFoundCard';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-[92px] md:pt-[178px]">
        <NotFoundCard />
      </main>
      <Footer />
    </>
  );
}
