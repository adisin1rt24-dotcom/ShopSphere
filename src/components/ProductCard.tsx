import { ArrowLeftRight, Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Product } from '../types/shop';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isCompared } = useShop();
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  return (
    <article className="group flex flex-col bg-white border border-slate-200/90 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <Link to={`/product/${product.id}`} className="block w-full h-full focus-visible:outline-none">
          <ProductVisual product={product} />
        </Link>

        {/* Quiet 1-line discount indicator */}
        {product.discountPercent > 0 && (
          <span className="absolute top-3 left-3 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white bg-navy-900/90 rounded">
            -{product.discountPercent}%
          </span>
        )}

        {/* Quick actions: Wishlist & Compare */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={compared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
            title={compared ? 'In comparison' : 'Compare product'}
            className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
              compared
                ? 'bg-violet-700 text-white border-violet-700'
                : 'bg-white/90 text-slate-700 border-slate-200 hover:bg-white hover:text-navy-900'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            title={wishlisted ? 'Saved to wishlist' : 'Save to wishlist'}
            className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
              wishlisted
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white/90 text-slate-700 border-slate-200 hover:bg-white hover:text-rose-600'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-medium uppercase tracking-wider truncate">{product.brand}</span>
          <span className="inline-flex items-center gap-1 text-slate-700 font-medium tabular-nums shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
            <span className="text-slate-400">({product.reviewCount})</span>
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-1.5 text-[15px] font-semibold text-slate-900 leading-snug line-clamp-2 hover:text-violet-700 transition-colors"
        >
          {product.name}
        </Link>

        <p className="mt-1 text-xs text-slate-500 truncate">{product.category}</p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3 border-t border-slate-100">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-base font-bold text-navy-900">${product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through">${product.originalPrice}</span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-navy-900 rounded-lg hover:bg-violet-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
