import { useMemo, useState } from 'react';
import { ArrowRight, ShoppingBag, Sparkles, Star, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategoryName } from '../types/shop';
import { ProductVisual } from './ProductVisual';

type BudgetTier = 'any' | 'under50' | '50to150' | '150to300' | 'over300';
type PriorityMode = 'balanced' | 'deals' | 'topRated' | 'newest';

export function SmartAssistantDrawer() {
  const { assistantOpen, setAssistantOpen, addToCart } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<'All' | CategoryName>('All');
  const [budget, setBudget] = useState<BudgetTier>('any');
  const [priority, setPriority] = useState<PriorityMode>('balanced');
  const [preferenceNote, setPreferenceNote] = useState('');

  const recommendations = useMemo(() => {
    let pool = PRODUCTS.filter((p) =>
      selectedCategory === 'All' ? true : p.category === selectedCategory
    );

    if (budget === 'under50') pool = pool.filter((p) => p.price < 50);
    if (budget === '50to150') pool = pool.filter((p) => p.price >= 50 && p.price <= 150);
    if (budget === '150to300') pool = pool.filter((p) => p.price > 150 && p.price <= 300);
    if (budget === 'over300') pool = pool.filter((p) => p.price > 300);

    const kw = preferenceNote.trim().toLowerCase();
    const scored = pool.map((p) => {
      let score = p.rating * 10 + p.discountPercent * 0.4;
      if (priority === 'deals') score += p.discountPercent * 1.5;
      if (priority === 'topRated') score += p.rating * 20 + Math.min(p.reviewCount / 50, 10);
      if (priority === 'newest' && p.tags.includes('new')) score += 25;
      if (kw) {
        const hay = `${p.name} ${p.brand} ${p.description} ${p.category}`.toLowerCase();
        if (hay.includes(kw)) score += 35;
      }
      return { product: p, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 4).map((s) => s.product);
  }, [selectedCategory, budget, priority, preferenceNote]);

  if (!assistantOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-navy-950/50 backdrop-blur-xs"
        onClick={() => setAssistantOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-label="Smart Shopping Assistant"
        className="relative z-10 w-full max-w-lg bg-white h-full shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-5 bg-navy-950 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-violet-700 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <div>
              <h2 className="text-base font-bold leading-tight">Smart Shopping Assistant</h2>
              <p className="text-xs text-slate-300">Tailored recommendations by budget and priority</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAssistantOpen(false)}
            aria-label="Close Smart Assistant"
            className="w-9 h-9 rounded-lg bg-navy-900 text-slate-200 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Step 1: Category */}
          <div className="space-y-2">
            <label htmlFor="assistant-category" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              1. Category Preference
            </label>
            <select
              id="assistant-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'All' | CategoryName)}
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-violet-600"
            >
              <option value="All">All Categories (Smart Mix)</option>
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: Budget */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              2. Target Budget
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'any', label: 'Any Budget' },
                { id: 'under50', label: 'Under $50' },
                { id: '50to150', label: '$50 – $150' },
                { id: '150to300', label: '$150 – $300' },
                { id: 'over300', label: '$300+' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBudget(opt.id as BudgetTier)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    budget === opt.id
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Priority */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              3. What Matters Most?
            </span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'balanced', label: 'Balanced Pick' },
                { id: 'deals', label: 'Biggest Discounts' },
                { id: 'topRated', label: 'Highest Rated' },
                { id: 'newest', label: 'New Arrivals' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPriority(opt.id as PriorityMode)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    priority === opt.id
                      ? 'bg-violet-700 text-white border-violet-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Optional keyword */}
          <div className="space-y-2">
            <label htmlFor="assistant-keyword" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              4. Specific Need (Optional)
            </label>
            <input
              id="assistant-keyword"
              type="text"
              value={preferenceNote}
              onChange={(e) => setPreferenceNote(e.target.value)}
              placeholder="e.g. wireless, silk, vitamin c, travel, coffee..."
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
            />
          </div>

          {/* Live Results */}
          <div className="pt-2 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-navy-950">Recommended for You</h3>
              <span className="text-xs text-slate-500 tabular-nums">{recommendations.length} matches</span>
            </div>

            {recommendations.length === 0 ? (
              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-2">
                <p className="text-sm font-medium text-slate-800">No exact matches in that price bracket.</p>
                <button
                  type="button"
                  onClick={() => {
                    setBudget('any');
                    setPreferenceNote('');
                  }}
                  className="text-xs font-semibold text-violet-700 hover:underline cursor-pointer"
                >
                  Reset budget filter
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {recommendations.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3.5 p-3 rounded-xl border border-slate-200 bg-white hover:border-violet-300 transition-colors"
                  >
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setAssistantOpen(false)}
                      className="w-20 h-16 rounded-lg overflow-hidden shrink-0 bg-slate-100"
                    >
                      <ProductVisual product={product} />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => setAssistantOpen(false)}
                        className="text-sm font-semibold text-slate-900 hover:text-violet-700 line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 tabular-nums">
                        <span className="font-bold text-navy-900">${product.price}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5 text-slate-700">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {product.rating.toFixed(1)}
                        </span>
                        <span>·</span>
                        <span className="text-violet-700 font-medium">-{product.discountPercent}%</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(product.id)}
                      aria-label={`Add ${product.name} to cart`}
                      className="w-9 h-9 rounded-lg bg-navy-900 text-white hover:bg-violet-700 flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <Link
            to={`/products${selectedCategory !== 'All' ? `?category=${encodeURIComponent(selectedCategory)}` : ''}`}
            onClick={() => setAssistantOpen(false)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-violet-700"
          >
            Browse full filtered catalog
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
