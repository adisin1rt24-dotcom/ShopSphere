import { ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useShop } from '../context/ShopContext';
import { getProductById } from '../data/products';
import { Product } from '../types/shop';

export function WishlistPage() {
  const { wishlist } = useShop();

  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            Saved Collection
          </p>
          <h1 className="mt-1 text-3xl font-bold text-navy-950">Your Wishlist</h1>
          <p className="mt-1 text-sm text-slate-600">
            Saved items stay synced locally across refreshes so you can revisit them anytime.
          </p>
        </div>
        <span className="text-sm font-medium text-slate-600 tabular-nums">
          {savedProducts.length} saved {savedProducts.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="p-14 rounded-2xl bg-white border border-slate-200 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-navy-950">No saved items yet</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Tap the heart icon on any product card to save favourites for later comparison or checkout.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors"
          >
            Discover Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
