import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, HERO_BANNER_IMAGE, PRODUCTS } from '../data/products';
import { ProductTag } from '../types/shop';

const COLLECTION_SPOTLIGHTS = [
  {
    title: 'Precision Electronics',
    subtitle: 'ANC audio, OLED ultrabooks, and titanium wearables.',
    to: '/electronics',
    image: '/src/assets/images/product_electronics_headphones_1797501136478.jpg',
    cta: 'Shop Electronics',
  },
  {
    title: 'Tailored Fashion',
    subtitle: 'Italian merino suiting, silk midis, and organic linen.',
    to: '/mens-fashion',
    image: '/src/assets/images/product_fashion_tailored_1797501138105.jpg',
    cta: 'Explore Apparel',
  },
  {
    title: 'Beauty & Botanical Care',
    subtitle: 'Stabilized vitamin serums, ceramides, and clean colour.',
    to: '/beauty',
    image: '/src/assets/images/product_beauty_serum_1797501136921.jpg',
    cta: 'Shop Beauty',
  },
  {
    title: 'Architectural Living',
    subtitle: 'Dual-boiler espresso stations, stoneware, and lighting.',
    to: '/products?category=Home%20and%20Kitchen',
    image: '/src/assets/images/product_home_espresso_1797501139109.jpg',
    cta: 'Shop Home & Kitchen',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Comparing two headphones side-by-side before ordering saved me twenty minutes of opening browser tabs. My package arrived in 48 hours.',
    author: 'Ananya Deshmukh',
    role: 'Industrial Designer, Bengaluru',
    category: 'Electronics',
  },
  {
    quote:
      'The Smart Assistant narrowed my $150 skincare gift budget down to three dermatologist-backed picks instantly. Everything felt thoughtful and effortless.',
    author: 'Marcus Sterling',
    role: 'Product Manager, Austin',
    category: 'Beauty & Skincare',
  },
  {
    quote:
      'Tailoring quality on the wool blazer rivals boutique houses at nearly half the markup. Wishlist sync across visits made building my wardrobe simple.',
    author: 'Claire Beaumont',
    role: 'Creative Director, Toronto',
    category: "Men's & Women's Fashion",
  },
];

export function HomePage() {
  const { setAssistantOpen, recentlyViewedProducts } = useShop();
  const [activeTab, setActiveTab] = useState<ProductTag>('deal');

  const curatedGrid = useMemo(() => {
    return PRODUCTS.filter((p) => p.tags.includes(activeTab)).slice(0, 8);
  }, [activeTab]);

  // Personalized recommendations derived from recently viewed categories
  const recommendedProducts = useMemo(() => {
    const recentCategories = new Set(recentlyViewedProducts.map((p) => p.category));
    const recentIds = new Set(recentlyViewedProducts.map((p) => p.id));
    const matches = PRODUCTS.filter(
      (p) => recentCategories.has(p.category) && !recentIds.has(p.id)
    );
    return (matches.length >= 4 ? matches : PRODUCTS.filter((p) => !recentIds.has(p.id))).slice(0, 4);
  }, [recentlyViewedProducts]);

  return (
    <div className="space-y-16 pb-8">
      {/* Hero Banner */}
      <section className="bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                ShopSphere Marketplace · Curated Multi-Category Store
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-balance">
                Shop Smarter, Discover More, All in One Place.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Experience seamless shopping across electronics, tailored fashion, clean beauty, footwear, and modern home essentials with intelligent recommendations and side-by-side comparison.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-navy-950 bg-white rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap"
                >
                  Explore All Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setAssistantOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-violet-700 rounded-xl hover:bg-violet-600 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Launch Smart Assistant
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-navy-800 bg-navy-900">
                <img
                  src={HERO_BANNER_IMAGE}
                  alt="Curated ShopSphere flagship collection featuring headphones, skincare serum, smartwatch, and leather bag"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-violet-200">Seasonal Edit</p>
                    <p className="text-lg font-bold text-white">Up to 31% off Smart Deals</p>
                  </div>
                  <Link
                    to="/products?deal=true"
                    className="px-4 py-2 text-xs font-semibold bg-white text-navy-950 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                  >
                    Shop Deals
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column value bar below hero split */}
          <div className="mt-10 pt-8 border-t border-navy-800/90 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">Free Express Delivery</p>
                <p className="text-xs text-slate-400">Complimentary on orders $99+</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">Verified Authenticity</p>
                <p className="text-xs text-slate-400">Direct brand partnerships & warranties</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">30-Day Seamless Returns</p>
                <p className="text-xs text-slate-400">Instant pickup & zero-hassle refunds</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-white">Smart Price Comparison</p>
                <p className="text-xs text-slate-400">Compare specs & ratings side-by-side</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Categories Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-950 tracking-tight">
              Browse by Category
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Nine curated departments built for everyday utility and refined taste.
            </p>
          </div>
          <Link
            to="/products"
            className="text-sm font-semibold text-violet-700 hover:text-violet-800 inline-flex items-center gap-1 whitespace-nowrap"
          >
            View all 34 items
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={cat.route}
              className="group p-4 rounded-xl bg-white border border-slate-200 hover:border-violet-500 hover:shadow-md transition-all flex flex-col justify-between min-h-[108px]"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                Shop
              </span>
              <span className="mt-2 text-sm font-bold text-navy-950 group-hover:text-violet-700 transition-colors leading-snug">
                {cat.shortLabel}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Curated Discovery Tabs: Today's Deals / Trending / Bestsellers / New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-950 tracking-tight">
              Featured Marketplace Picks
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Switch views across today's sharpest discounts, trending essentials, and new arrivals.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start md:self-auto overflow-x-auto max-w-full">
            {[
              { id: 'deal', label: "Today's Deals" },
              { id: 'trending', label: 'Trending' },
              { id: 'bestseller', label: 'Bestsellers' },
              { id: 'new', label: 'New Arrivals' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as ProductTag)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-navy-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {curatedGrid.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Collection Spotlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-950 tracking-tight">
            Signature Collections
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Dedicated storefronts across electronics, fashion, beauty, and culinary living.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COLLECTION_SPOTLIGHTS.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 bg-navy-900"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-200 max-w-md">{item.subtitle}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white text-navy-950 rounded-lg group-hover:bg-violet-600 group-hover:text-white transition-colors whitespace-nowrap shrink-0">
                  {item.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Personalized Recommendations + Smart Tools Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="rounded-2xl bg-gradient-to-r from-navy-950 via-navy-900 to-violet-950 text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
              Smart Shopping Suite
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Not sure which option fits your budget?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Use our interactive Smart Assistant to match products to your exact price ceiling, or compare any two items side-by-side by rating and specifications.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="px-5 py-3 text-sm font-semibold bg-white text-navy-950 rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              Open Smart Assistant
            </button>
            <Link
              to="/compare"
              className="px-5 py-3 text-sm font-semibold bg-violet-700 text-white rounded-xl hover:bg-violet-600 transition-colors whitespace-nowrap"
            >
              Compare Products
            </Link>
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-navy-950 tracking-tight">
                Recommended for Your Interests
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Adapted in real time from your browsing history and saved categories.
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-violet-700 hover:underline whitespace-nowrap"
            >
              See more
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-950 tracking-tight">
            Trusted by Everyday Shoppers
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Verified feedback from customers across all nine ShopSphere categories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.author}
              className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">"{t.quote}"</p>
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-navy-950">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
