import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useShop } from '../context/ShopContext';
import { getProductById, PRODUCTS } from '../data/products';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared,
    recordView,
    recentlyViewedProducts,
  } = useShop();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (product) {
      recordView(product.id);
      setSelectedVariant(product.variants?.[0]);
      setQuantity(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    ).slice(0, 4);
  }, [product]);

  const recentOthers = useMemo(() => {
    if (!product) return [];
    return recentlyViewedProducts.filter((p) => p.id !== product.id).slice(0, 4);
  }, [product, recentlyViewedProducts]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-navy-950">Product not found</h1>
        <p className="text-sm text-slate-600">
          The item you requested may have moved or is no longer available.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Products
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);
  const savings = product.originalPrice - product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-navy-950">Home</Link>
        <span>/</span>
        <Link
          to={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-navy-950"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Split: Sticky Visual Gallery + Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 bg-white">
            <ProductVisual product={product} />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-700">
              <span>{product.brand}</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500">{product.category}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-navy-950 tracking-tight text-balance">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 text-sm pt-1">
              <span className="inline-flex items-center gap-1 font-semibold text-slate-900 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
              <span className="text-slate-500 tabular-nums">
                {product.reviewCount} verified reviews
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-emerald-700 font-medium">In Stock</span>
            </div>
          </div>

          {/* Pricing Block */}
          <div className="p-5 rounded-xl bg-slate-100/80 border border-slate-200 flex items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-3xl font-bold text-navy-950">${product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-base text-slate-400 line-through">${product.originalPrice}</span>
              )}
            </div>
            {product.discountPercent > 0 && (
              <span className="text-xs font-semibold text-violet-800 tabular-nums">
                Save ${savings} ({product.discountPercent}% OFF)
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {product.description}
          </p>

          {/* Variant Selector */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Select Option: <strong className="text-navy-950">{selectedVariant}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                      selectedVariant === variant
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Primary Purchase Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-slate-300 rounded-xl bg-white h-12">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-full flex items-center justify-center text-slate-600 hover:text-navy-950 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-full flex items-center justify-center text-slate-600 hover:text-navy-950 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, quantity, selectedVariant)}
              className="flex-1 min-w-[180px] h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`h-12 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                wishlisted
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              {wishlisted ? 'Saved' : 'Wishlist'}
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-label="Toggle compare"
              className={`h-12 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                compared
                  ? 'bg-violet-50 text-violet-800 border-violet-300'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              {compared ? 'Comparing' : 'Compare'}
            </button>
          </div>

          {/* Highlights */}
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <h2 className="text-sm font-bold text-navy-950">Key Highlights</h2>
            <ul className="space-y-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-violet-700 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications Table */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h2 className="text-sm font-bold text-navy-950">Technical Specifications</h2>
            <dl className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
              {Object.entries(product.specs).map(([key, val]) => (
                <div key={key} className="px-4 py-2.5 grid grid-cols-3 gap-4 text-sm">
                  <dt className="text-slate-500 font-medium">{key}</dt>
                  <dd className="col-span-2 text-slate-900 font-medium">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 pt-2">
            <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-100/70">
              <Truck className="w-4 h-4 text-navy-900 shrink-0" />
              <span>Free delivery on orders $99+</span>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-100/70">
              <ShieldCheck className="w-4 h-4 text-navy-900 shrink-0" />
              <span>30-day return & warranty support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-6 border-t border-slate-200">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl font-bold text-navy-950">Related in {product.category}</h2>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-semibold text-violet-700 hover:underline"
            >
              Browse category
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentOthers.length > 0 && (
        <section className="pt-6 border-t border-slate-200">
          <h2 className="text-2xl font-bold text-navy-950 mb-6">Recently Viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentOthers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
