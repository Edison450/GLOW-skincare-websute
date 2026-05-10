import { Routes, Route } from 'react-router-dom';
import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { ProductShowcase } from '@/app/components/ProductShowcase';
import { Benefits } from '@/app/components/Benefits';
import { Testimonials } from '@/app/components/Testimonials';
import { Newsletter } from '@/app/components/Newsletter';
import { Footer } from '@/app/components/Footer';
import { ProductsPage } from '@/app/pages/ProductsPage';
import { ProductDetailPage } from '@/app/pages/ProductDetailPage';
import { LearnMorePage } from '@/app/pages/LearnMorePage';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Routes>
        <Route path="/" element={
          <main>
            <Hero />
            <ProductShowcase />
            <Benefits />
            <Testimonials />
            <Newsletter />
          </main>
        } />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/learn-more" element={<LearnMorePage />} />
      </Routes>
      <Footer />
    </div>
  );
}
