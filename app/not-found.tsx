import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { NotFoundCard } from '@/components/NotFoundCard';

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
