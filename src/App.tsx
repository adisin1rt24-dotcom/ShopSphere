import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SmartAssistantDrawer } from './components/SmartAssistantDrawer';
import { ShopProvider, useShop } from './context/ShopContext';
import { LoginPage, SignupPage } from './pages/AuthPages';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ComparePage } from './pages/ComparePage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage } from './pages/InfoPages';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toastMessage } = useShop();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-navy-950 text-white text-sm font-medium shadow-xl border border-violet-500/40"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
      <h1 className="text-3xl font-bold text-navy-950">Page not found</h1>
      <p className="text-sm text-slate-600">
        The requested ShopSphere route does not exist. Explore our marketplace below.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link to="/" className="px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-xl">
          Go Home
        </Link>
        <Link to="/products" className="px-5 py-2.5 text-sm font-semibold text-navy-950 bg-slate-200 rounded-xl">
          All Products
        </Link>
      </div>
    </div>
  );
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route
            path="/mens-fashion"
            element={
              <CatalogPage
                lockedCategory="Men's Fashion"
                pageTitle="Men's Fashion"
                pageSubtitle="Tailored Italian merino suiting, breathable Oxford shirts, and heavyweight urban essentials."
              />
            }
          />
          <Route
            path="/womens-fashion"
            element={
              <CatalogPage
                lockedCategory="Women's Fashion"
                pageTitle="Women's Fashion"
                pageSubtitle="Fluid silk midis, structured gabardine outerwear, and fine cashmere layers."
              />
            }
          />
          <Route
            path="/electronics"
            element={
              <CatalogPage
                lockedCategory="Electronics"
                pageTitle="Electronics"
                pageSubtitle="Studio ANC headphones, OLED ultrabooks, titanium wearables, and mirrorless imaging."
              />
            }
          />
          <Route
            path="/beauty"
            element={
              <CatalogPage
                lockedCategory="Beauty and Skincare"
                pageTitle="Beauty & Skincare"
                pageSubtitle="Stabilized botanical serums, ceramide barrier care, invisible SPF, and clean pigment."
              />
            }
          />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <SmartAssistantDrawer />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <AppShell />
      </ShopProvider>
    </BrowserRouter>
  );
}
