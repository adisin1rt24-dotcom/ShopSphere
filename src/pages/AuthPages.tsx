import React, { useState } from 'react';
import { LogOut, Package, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export function LoginPage() {
  const { user, orders, loginDemo, logoutDemo } = useShop();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  if (user) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-navy-900 text-white flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-navy-950">{user.name}</h1>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logoutDemo}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-navy-950">Recent Demo Orders</h2>
          {orders.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-3">
              <Package className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm text-slate-600">You have not placed any demo orders yet.</p>
              <Link to="/products" className="inline-block text-sm font-semibold text-violet-700 hover:underline">
                Browse products
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-navy-950">Order #{order.id}</p>
                    <p className="text-xs text-slate-500">
                      {order.items.length} item(s) · {order.paymentMethod}
                    </p>
                  </div>
                  <span className="text-base font-bold text-navy-950 tabular-nums">${order.total}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    loginDemo(email.trim());
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="p-7 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            ShopSphere Account
          </p>
          <h1 className="text-2xl font-bold text-navy-950">Welcome Back</h1>
          <p className="text-sm text-slate-600">
            Sign in to access saved carts, wishlists, and quick checkout.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="text-xs font-semibold text-slate-700">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="text-xs font-semibold text-slate-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <p className="text-xs text-center text-slate-600">
          New to ShopSphere?{' '}
          <Link to="/signup" className="font-semibold text-violet-700 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export function SignupPage() {
  const { signupDemo } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;
    signupDemo(name, email);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="p-7 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            Join ShopSphere
          </p>
          <h1 className="text-2xl font-bold text-navy-950">Create Your Account</h1>
          <p className="text-sm text-slate-600">
            Unlock personalized recommendations, persistent wishlists, and one-step demo checkout.
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="signup-name" className="text-xs font-semibold text-slate-700">
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Priya Sharma"
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-email" className="text-xs font-semibold text-slate-700">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="priya@example.com"
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="signup-password" className="text-xs font-semibold text-slate-700">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 text-sm font-semibold text-white bg-violet-700 rounded-xl hover:bg-violet-600 transition-colors cursor-pointer"
          >
            Create Account
          </button>
        </form>

        <p className="text-xs text-center text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-navy-900 hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
}
