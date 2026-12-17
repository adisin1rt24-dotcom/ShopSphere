import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { CategoryName } from '../types/shop';

interface CatalogPageProps {
  lockedCategory?: CategoryName;
  pageTitle?: string;
  pageSubtitle?: string;
}

type PriceRange = 'all' | 'under50' | '50to150' | '150to300' | 'over300';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

export function CatalogPage({
  lockedCategory,
  pageTitle,
  pageSubtitle,
}: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const urlCategory = (searchParams.get('category') as CategoryName | null) || null;
  const urlDeal = searchParams.get('deal') === 'true';

  const [searchText, setSearchText] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<'All' | CategoryName>(
    lockedCategory || urlCategory || 'All'
  );
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [dealsOnly, setDealsOnly] = useState<boolean>(urlDeal);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setSearchText(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (lockedCategory) {
      setSelectedCategory(lockedCategory);
    } else if (urlCategory) {
      setSelectedCategory(urlCategory);
    } else {
      setSelectedCategory('All');
    }
  }, [lockedCategory, urlCategory]);

  useEffect(() => {
    setDealsOnly(urlDeal);
  }, [urlDeal]);

  const filteredProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (dealsOnly && p.discountPercent < 25) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (priceRange === 'under50' && p.price >= 50) return false;
      if (priceRange === '50to150' && (p.price < 50 || p.price > 150)) return false;
      if (priceRange === '150to300' && (p.price <= 150 || p.price > 300)) return false;
      if (priceRange === 'over300' && p.price <= 300) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'discount') sorted.sort((a, b) => b.discountPercent - a.discountPercent);
    return sorted;
  }, [searchText, selectedCategory, dealsOnly, minRating, priceRange, sortBy]);

  const handleResetFilters = () => {
    setSearchText('');
    if (!lockedCategory) {
      setSelectedCategory('All');
      setSearchParams({});
    }
    setPriceRange('all');
    setMinRating(0);
    setDealsOnly(false);
    setSortBy('featured');
  };

  const heading = pageTitle || (selectedCategory === 'All' ? 'All Products' : selectedCategory);
  const subtitle =
    pageSubtitle ||
    (selectedCategory === 'All'
      ? 'Explore our complete 34-item marketplace across 9 curated categories.'
      : CATEGORIES.find((c) => c.name === selectedCategory)?.description ||
        'Curated selection with verified specs and smart pricing.');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            ShopSphere Catalog
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            {heading}
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-sm text-slate-500 tabular-nums">
            Showing <strong className="text-navy-950">{filteredProducts.length}</strong> results
          </span>
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-10 px-3 text-sm bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-violet-600"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-navy-950">
                <SlidersHorizontal className="w-4 h-4 text-violet-700" />
                Filters
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-violet-700 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Keyword search inside catalog */}
            <div className="space-y-2">
              <label htmlFor="catalog-search" className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Keyword
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="catalog-search"
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Filter by keyword..."
                  className="w-full h-9 pl-9 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>

            {/* Category filter (if not locked to a dedicated category page) */}
            {!lockedCategory && (
              <div className="space-y-2">
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Category
                </span>
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === 'All'
                        ? 'bg-navy-900 text-white font-medium'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    All Categories
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors cursor-pointer ${
                        selectedCategory === cat.name
                          ? 'bg-navy-900 text-white font-medium'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Price Filter */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Price Range
              </span>
              <div className="space-y-1">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under50', label: 'Under $50' },
                  { id: '50to150', label: '$50 – $150' },
                  { id: '150to300', label: '$150 – $300' },
                  { id: 'over300', label: '$300+' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriceRange(opt.id as PriceRange)}
                    className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors cursor-pointer ${
                      priceRange === opt.id
                        ? 'bg-violet-50 text-violet-800 font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Minimum Rating
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { val: 0, label: 'All' },
                  { val: 4.5, label: '4.5+ ★' },
                  { val: 4.8, label: '4.8+ ★' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setMinRating(opt.val)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      minRating === opt.val
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Smart Deals Toggle */}
            <label className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 cursor-pointer">
              <span className="text-sm font-medium text-slate-800">Smart Deals (25%+ Off)</span>
              <input
                type="checkbox"
                checked={dealsOnly}
                onChange={(e) => setDealsOnly(e.target.checked)}
                className="w-4 h-4 accent-violet-700 rounded"
              />
            </label>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
              <h2 className="text-lg font-bold text-navy-950">No matching products found</h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Try clearing one of your active price, rating, or keyword filters to explore more items.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-lg hover:bg-violet-700 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
