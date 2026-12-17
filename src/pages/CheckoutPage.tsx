import React, { useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { getProductById } from '../data/products';
import { OrderRecord } from '../types/shop';

export function CheckoutPage() {
  const { cart, cartSummary, user, placeOrder } = useShop();
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card (Demo)');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const cartLines = cart
    .map((item) => ({
      item,
      product: getProductById(item.productId),
    }))
    .filter(
      (entry): entry is { item: typeof cart[number]; product: NonNullable<ReturnType<typeof getProductById>> } =>
        Boolean(entry.product)
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartLines.length === 0) return;

    const order = placeOrder({
      items: cartLines.map(({ item, product }) => ({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        quantity: item.quantity,
        selectedVariant: item.selectedVariant,
      })),
      subtotal: cartSummary.subtotal,
      discountSaved: cartSummary.discountSaved,
      deliveryCharge: cartSummary.deliveryCharge,
      total: cartSummary.finalTotal,
      paymentMethod,
      customer: {
        fullName,
        email,
        phone,
        address,
        city,
        postalCode,
      },
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 space-y-6">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider">Order Confirmed</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy-950">
                Order #{confirmedOrder.id} — Preparing Shipment
              </h1>
            </div>
          </div>

          <p className="text-sm text-slate-600">
            Thank you, <strong>{confirmedOrder.customer.fullName}</strong>. This is a demo confirmation receipt; no real payment was processed.
          </p>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Shipping To
              </p>
              <p className="mt-1 font-medium text-navy-950">{confirmedOrder.customer.address}</p>
              <p className="text-slate-600">
                {confirmedOrder.customer.city}, {confirmedOrder.customer.postalCode}
              </p>
              <p className="text-slate-600">{confirmedOrder.customer.phone}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Payment & Total
              </p>
              <p className="mt-1 font-medium text-navy-950">{confirmedOrder.paymentMethod}</p>
              <p className="text-slate-600 tabular-nums">
                Delivery: {confirmedOrder.deliveryCharge === 0 ? 'Free' : `$${confirmedOrder.deliveryCharge}`}
              </p>
              <p className="text-base font-bold text-navy-950 tabular-nums mt-1">
                Total Paid: ${confirmedOrder.total}
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {confirmedOrder.items.map((line) => (
              <div
                key={`${line.productId}-${line.selectedVariant || 'default'}`}
                className="px-4 py-3 flex items-center justify-between gap-4 text-sm bg-white"
              >
                <div>
                  <p className="font-semibold text-navy-950">{line.name}</p>
                  <p className="text-xs text-slate-500">
                    Qty {line.quantity}
                    {line.selectedVariant ? ` · ${line.selectedVariant}` : ''}
                  </p>
                </div>
                <span className="font-bold text-navy-950 tabular-nums">
                  ${line.price * line.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/products"
              className="px-6 py-3 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="px-6 py-3 text-sm font-semibold text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartLines.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-navy-950">Your cart is empty</h1>
        <p className="text-sm text-slate-600">
          Add items to your cart before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="inline-block px-6 py-3 text-sm font-semibold text-white bg-navy-900 rounded-xl"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            Demo Checkout
          </p>
          <h1 className="mt-1 text-3xl font-bold text-navy-950">Shipping & Payment</h1>
        </div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 bg-slate-100 px-3 py-2 rounded-lg">
          <ShieldCheck className="w-4 h-4 text-violet-700" />
          Demo environment — no real payment is charged
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Customer Details */}
          <section className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-navy-950">1. Customer Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="chk-name" className="text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="chk-email" className="text-xs font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aarav@example.com"
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="chk-phone" className="text-xs font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>
          </section>

          {/* Delivery Address */}
          <section className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-navy-950">2. Delivery Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="chk-addr" className="text-xs font-semibold text-slate-700">
                  Street Address & Apartment
                </label>
                <input
                  id="chk-addr"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="742 Evergreen Avenue, Suite 4B"
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="chk-city" className="text-xs font-semibold text-slate-700">
                  City / State
                </label>
                <input
                  id="chk-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="San Francisco, CA"
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="chk-zip" className="text-xs font-semibold text-slate-700">
                  Postal Code
                </label>
                <input
                  id="chk-zip"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="94107"
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>
          </section>

          {/* Payment Selection */}
          <section className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-navy-950">3. Payment Method (Demo)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'Credit / Debit Card (Demo)',
                  label: 'Card (Demo)',
                  desc: 'Instant simulated authorization',
                  icon: CreditCard,
                },
                {
                  id: 'UPI / Digital Wallet (Demo)',
                  label: 'UPI / Wallet',
                  desc: 'Fast digital transfer',
                  icon: Smartphone,
                },
                {
                  id: 'Cash on Delivery',
                  label: 'Cash on Delivery',
                  desc: 'Pay upon package arrival',
                  icon: Truck,
                },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-navy-950 text-white border-navy-950'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-5 h-5 mb-2 ${active ? 'text-violet-300' : 'text-navy-900'}`} />
                    <p className="text-sm font-bold">{opt.label}</p>
                    <p className={`text-xs mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4 p-6 rounded-2xl bg-white border border-slate-200 space-y-5 lg:sticky lg:top-28">
          <h2 className="text-lg font-bold text-navy-950">Order Summary</h2>
          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
            {cartLines.map(({ item, product }) => (
              <div
                key={`${item.productId}-${item.selectedVariant || 'default'}`}
                className="py-2.5 flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-navy-950 truncate">{product.name}</p>
                  <p className="text-xs text-slate-500">Qty {item.quantity}</p>
                </div>
                <span className="font-semibold text-navy-950 tabular-nums shrink-0">
                  ${product.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <dl className="space-y-2.5 text-sm border-t border-b border-slate-200 py-4 tabular-nums">
            <div className="flex justify-between text-slate-600">
              <dt>Subtotal</dt>
              <dd>${cartSummary.subtotal}</dd>
            </div>
            <div className="flex justify-between text-emerald-700 font-medium">
              <dt>Discount Savings</dt>
              <dd>-${cartSummary.discountSaved}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Delivery Charges</dt>
              <dd>{cartSummary.deliveryCharge === 0 ? 'Free' : `$${cartSummary.deliveryCharge}`}</dd>
            </div>
          </dl>

          <div className="flex items-baseline justify-between tabular-nums">
            <span className="text-base font-bold text-navy-950">Total</span>
            <span className="text-2xl font-bold text-navy-950">${cartSummary.finalTotal}</span>
          </div>

          <button
            type="submit"
            className="w-full h-12 text-sm font-semibold text-white bg-violet-700 rounded-xl hover:bg-violet-600 transition-colors cursor-pointer"
          >
            Place Demo Order
          </button>
        </aside>
      </form>
    </div>
  );
}
