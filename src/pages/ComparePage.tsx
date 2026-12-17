import { ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductVisual } from '../components/ProductVisual';
import { useShop } from '../context/ShopContext';
import { getProductById, PRODUCTS } from '../data/products';

export function ComparePage() {
  const { compareIds, setComparePair, addToCart } = useShop();

  const firstId = compareIds[0] || PRODUCTS[0].id;
  const secondId = compareIds[1] || PRODUCTS[2].id;

  const productA = getProductById(firstId) || PRODUCTS[0];
  const productB = getProductById(secondId) || PRODUCTS[2];

  const allSpecKeys = Array.from(
    new Set([...Object.keys(productA.specs), ...Object.keys(productB.specs)])
  );

  const betterPrice =
    productA.price === productB.price
      ? 'tie'
      : productA.price < productB.price
      ? 'A'
      : 'B';
  const betterRating =
    productA.rating === productB.rating
      ? 'tie'
      : productA.rating > productB.rating
      ? 'A'
      : 'B';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
          Side-by-Side Analysis
        </p>
        <h1 className="mt-1 text-3xl font-bold text-navy-950">Compare Products</h1>
        <p className="mt-1 text-sm text-slate-600">
          Evaluate any two items side-by-side across price, discounts, ratings, and technical specifications.
        </p>
      </div>

      {/* Product Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
          <label htmlFor="compare-select-a" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Product A
          </label>
          <select
            id="compare-select-a"
            value={productA.id}
            onChange={(e) => setComparePair(e.target.value, productB.id)}
            className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-violet-600"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} (${p.price}) — {p.category}
              </option>
            ))}
          </select>

          <Link to={`/product/${productA.id}`} className="block aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
            <ProductVisual product={productA} />
          </Link>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500">{productA.brand}</p>
              <Link to={`/product/${productA.id}`} className="text-base font-bold text-navy-950 hover:text-violet-700">
                {productA.name}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => addToCart(productA.id)}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-navy-900 rounded-lg hover:bg-violet-700 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4">
          <label htmlFor="compare-select-b" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Product B
          </label>
          <select
            id="compare-select-b"
            value={productB.id}
            onChange={(e) => setComparePair(productA.id, e.target.value)}
            className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-violet-600"
          >
            {PRODUCTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} (${p.price}) — {p.category}
              </option>
            ))}
          </select>

          <Link to={`/product/${productB.id}`} className="block aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
            <ProductVisual product={productB} />
          </Link>

          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500">{productB.brand}</p>
              <Link to={`/product/${productB.id}`} className="text-base font-bold text-navy-950 hover:text-violet-700">
                {productB.name}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => addToCart(productB.id)}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-navy-900 rounded-lg hover:bg-violet-700 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Matrix */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-950 text-white">
              <tr>
                <th className="py-3.5 px-5 font-semibold w-1/4">Attribute</th>
                <th className="py-3.5 px-5 font-semibold w-[37.5%]">{productA.name}</th>
                <th className="py-3.5 px-5 font-semibold w-[37.5%]">{productB.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="bg-slate-50/70">
                <td className="py-3.5 px-5 font-semibold text-slate-600">Price</td>
                <td className="py-3.5 px-5 tabular-nums font-bold text-navy-950">
                  ${productA.price}{' '}
                  {betterPrice === 'A' && (
                    <span className="ml-2 text-xs font-semibold text-emerald-700">Lower Price</span>
                  )}
                </td>
                <td className="py-3.5 px-5 tabular-nums font-bold text-navy-950">
                  ${productB.price}{' '}
                  {betterPrice === 'B' && (
                    <span className="ml-2 text-xs font-semibold text-emerald-700">Lower Price</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-slate-600">Discount</td>
                <td className="py-3.5 px-5 tabular-nums text-violet-800 font-medium">
                  {productA.discountPercent}% OFF (MRP ${productA.originalPrice})
                </td>
                <td className="py-3.5 px-5 tabular-nums text-violet-800 font-medium">
                  {productB.discountPercent}% OFF (MRP ${productB.originalPrice})
                </td>
              </tr>
              <tr className="bg-slate-50/70">
                <td className="py-3.5 px-5 font-semibold text-slate-600">Rating</td>
                <td className="py-3.5 px-5 tabular-nums">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {productA.rating.toFixed(1)} ({productA.reviewCount} reviews)
                  </span>
                  {betterRating === 'A' && (
                    <span className="ml-2 text-xs font-semibold text-emerald-700">Top Rated</span>
                  )}
                </td>
                <td className="py-3.5 px-5 tabular-nums">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    {productB.rating.toFixed(1)} ({productB.reviewCount} reviews)
                  </span>
                  {betterRating === 'B' && (
                    <span className="ml-2 text-xs font-semibold text-emerald-700">Top Rated</span>
                  )}
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-semibold text-slate-600">Category</td>
                <td className="py-3.5 px-5 text-slate-800">{productA.category}</td>
                <td className="py-3.5 px-5 text-slate-800">{productB.category}</td>
              </tr>
              {allSpecKeys.map((key) => (
                <tr key={key}>
                  <td className="py-3.5 px-5 font-semibold text-slate-600">{key}</td>
                  <td className="py-3.5 px-5 text-slate-800">{productA.specs[key] || '—'}</td>
                  <td className="py-3.5 px-5 text-slate-800">{productB.specs[key] || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
