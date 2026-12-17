import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Compass,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';

const NAV_LINKS = [
  { to: '/products', label: 'All Products' },
  { to: '/electronics', label: 'Electronics' },
  { to: '/mens-fashion', label: "Men's" },
  { to: '/womens-fashion', label: "Women's" },
  { to: '/beauty', label: 'Beauty' },
  { to: '/compare', label: 'Compare' },
];

export function Navbar() {
  const { cartCount, wishlist, compareIds, user, setAssistantOpen } = useShop();
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed)
    ).slice(0, 5);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchFocused(false);
    setMobileOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Slim announcement bar */}
      <div className="bg-navy-950 text-slate-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="truncate">
            Free express shipping on orders over $99 <span className="text-slate-400 mx-1.5">·</span> Smart Deals up to 31% off
          </p>
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <Link to="/about" className="hover:text-white transition-colors whitespace-nowrap">
              About Us
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors whitespace-nowrap">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-navy-950 whitespace-nowrap shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-navy-900 text-white flex items-center justify-center">
            <Compass className="w-4 h-4 text-violet-300" />
          </span>
          ShopSphere
        </Link>

        {/* Primary Desktop Links */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-navy-950 border-violet-700 font-semibold'
                    : 'border-transparent hover:text-navy-950 hover:border-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md hidden md:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              placeholder="Search electronics, fashion, skincare..."
              aria-label="Search products"
              className="w-full h-10 pl-10 pr-4 text-sm bg-slate-100/90 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-500 focus:outline-none focus:bg-white focus:border-violet-600 transition-colors"
            />
          </form>

          {searchFocused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50">
              {suggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={() => {
                    setQuery('');
                    setSearchFocused(false);
                    navigate(`/product/${item.id}`);
                  }}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.brand} · {item.category}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-navy-900 tabular-nums shrink-0">
                    ${item.price}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Utility Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAssistantOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-violet-800 bg-violet-50 border border-violet-200 rounded-lg hover:bg-violet-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Smart Assistant
          </button>

          <Link
            to="/compare"
            aria-label={`Product comparison (${compareIds.length} selected)`}
            className="hidden sm:inline-flex xl:hidden relative items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeftRight className="w-4 h-4" />
            {compareIds.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 text-[10px] font-bold bg-violet-700 text-white rounded-full flex items-center justify-center tabular-nums">
                {compareIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-rose-600 text-white rounded-full flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-navy-900 text-white rounded-full flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to={user ? '/checkout' : '/login'}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-navy-900 rounded-lg hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0"
          >
            <User className="w-3.5 h-3.5" />
            {user ? user.name.split(' ')[0] : 'Sign In'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative md:hidden">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full h-10 pl-10 pr-4 text-sm bg-slate-100 border border-slate-200 rounded-lg"
            />
          </form>

          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-800 bg-slate-50 rounded-lg hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setAssistantOpen(true);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-violet-800 bg-violet-50 border border-violet-200 rounded-lg"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Smart Assistant
            </button>
            <Link
              to={user ? '/checkout' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-navy-900 rounded-lg"
            >
              <User className="w-3.5 h-3.5" />
              {user ? user.name : 'Login / Signup'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
