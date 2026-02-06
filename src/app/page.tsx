import Header from '@/components/Header';
import Hero from '@/components/Hero';
import OriginSection from '@/components/OriginSection';
import ProductGrid from '@/components/ProductGrid';
import B2BSection from '@/components/B2BSection';
import PaymentSection from '@/components/PaymentSection';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';
import BlogPreview from '@/components/BlogPreview';

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <Header />
      <Hero />
      <OriginSection />
      <ProductGrid />
      <B2BSection />
      <BlogPreview />
      <PaymentSection />
      <Footer />
      <CartModal />
    </main>
  );
}
