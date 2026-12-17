import React, { useState } from 'react';
import { Check, Compass, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" className="inline-flex items-center gap-2.5 text-xl font-bold text-white">
            <span className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center border border-navy-700">
              <Compass className="w-4 h-4 text-violet-300" />
            </span>
            ShopSphere
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            Shop Smarter, Discover More, and Experience Seamless Shopping All in One Place. Curated essentials across tech, fashion, beauty, and home.
          </p>
        </div>

        {/* Categories */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-semibold text-white">Shop Categories</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link to="/electronics" className="hover:text-white transition-colors">Electronics</Link></li>
            <li><Link to="/mens-fashion" className="hover:text-white transition-colors">Men's Fashion</Link></li>
            <li><Link to="/womens-fashion" className="hover:text-white transition-colors">Women's Fashion</Link></li>
            <li><Link to="/beauty" className="hover:text-white transition-colors">Beauty & Skincare</Link></li>
            <li><Link to="/products?category=Footwear" className="hover:text-white transition-colors">Footwear</Link></li>
            <li><Link to="/products?category=Home%20and%20Kitchen" className="hover:text-white transition-colors">Home & Kitchen</Link></li>
          </ul>
        </div>

        {/* Marketplace Links */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-sm font-semibold text-white">Explore</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/compare" className="hover:text-white transition-colors">Compare Products</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
            <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-sm font-semibold text-white">Weekly Drops & Smart Deals</h3>
          <p className="text-sm text-slate-400">
            Get curated new arrivals and subscriber-only seasonal offers delivered straight to your inbox.
          </p>
          {subscribed ? (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-navy-900 border border-violet-500/40 text-sm text-violet-200">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>You are subscribed to ShopSphere updates.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Newsletter email"
                  className="w-full h-10 pl-9 pr-3 text-sm bg-navy-900 border border-navy-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-400"
                />
              </div>
              <button
                type="submit"
                className="px-4 h-10 text-sm font-semibold text-white bg-violet-700 rounded-lg hover:bg-violet-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-navy-800/80 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ShopSphere Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-white transition-colors">Sign In</Link>
            <Link to="/signup" className="hover:text-white transition-colors">Create Account</Link>
            <Link to="/checkout" className="hover:text-white transition-colors">Demo Checkout</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
