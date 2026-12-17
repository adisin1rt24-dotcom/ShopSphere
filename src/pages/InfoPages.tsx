import React, { useState } from 'react';
import { CheckCircle2, Compass, Mail, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export function AboutPage() {
  const { setAssistantOpen } = useShop();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="rounded-2xl bg-navy-950 text-white p-8 sm:p-12 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">
          About ShopSphere
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">
          Shop Smarter, Discover More, and Experience Seamless Shopping All in One Place.
        </h1>
        <p className="text-base text-slate-300 leading-relaxed max-w-3xl">
          ShopSphere brings together intuitive product discovery, transparent side-by-side specification comparisons, editorial fashion presentation, clean beauty curation, and value-driven smart deals inside a single unified marketplace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
          <Compass className="w-6 h-6 text-violet-700" />
          <h2 className="text-lg font-bold text-navy-950">Curated Across 9 Categories</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Every product in our catalog—from ANC audio and Italian merino blazers to botanical skincare—is presented with clear specs, honest ratings, and direct savings.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
          <Sparkles className="w-6 h-6 text-violet-700" />
          <h2 className="text-lg font-bold text-navy-950">Intelligent Discovery</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our Smart Shopping Assistant and Product Comparison matrix help shoppers make confident decisions in seconds instead of guessing across dozens of tabs.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
          <ShieldCheck className="w-6 h-6 text-violet-700" />
          <h2 className="text-lg font-bold text-navy-950">Seamless Experience</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Instant cart calculations, persistent wishlists, recently viewed tracking, and transparent pricing thresholds make every visit effortless.
          </p>
        </div>
      </div>

      <div className="p-8 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h2 className="text-xl font-bold text-navy-950">Ready to explore the catalog?</h2>
          <p className="text-sm text-slate-600 mt-1">
            Browse all 34 curated items or try our Smart Shopping Assistant.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setAssistantOpen(true)}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-700 rounded-xl hover:bg-violet-600 cursor-pointer"
          >
            Smart Assistant
          </button>
          <Link
            to="/products"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-navy-800"
          >
            All Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Shipping Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
          Customer Concierge
        </p>
        <h1 className="mt-1 text-3xl font-bold text-navy-950">Contact Us</h1>
        <p className="mt-1 text-sm text-slate-600">
          Questions about sizing, product compatibility, or shipping? Our support desk responds within one business day.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-navy-950 text-white space-y-5">
            <h2 className="text-lg font-bold">Direct Channels</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email Support</p>
                  <p>care@shopsphere-demo.example</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Concierge Line</p>
                  <p>+1 (800) 555-0194 (Mon–Sat, 9am–7pm)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-violet-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Design & Fulfillment Studio</p>
                  <p>420 Market Street, Suite 800, San Francisco</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4">
              <div className="flex items-center gap-3 text-emerald-700">
                <CheckCircle2 className="w-7 h-7" />
                <h2 className="text-xl font-bold text-navy-950">Message Received</h2>
              </div>
              <p className="text-sm text-slate-600">
                Thanks, <strong>{name}</strong>. Your inquiry regarding <strong>{topic}</strong> has been logged, and a confirmation copy was noted for {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage('');
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 rounded-xl cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="ct-name" className="text-xs font-semibold text-slate-700">
                    Your Name
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Patel"
                    className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="ct-email" className="text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ct-topic" className="text-xs font-semibold text-slate-700">
                  Topic
                </label>
                <select
                  id="ct-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 px-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                >
                  <option>Order & Shipping Inquiry</option>
                  <option>Product Specifications & Sizing</option>
                  <option>Returns & Warranty</option>
                  <option>Partnership / General Feedback</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ct-msg" className="text-xs font-semibold text-slate-700">
                  Message
                </label>
                <textarea
                  id="ct-msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our team help you?"
                  className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-violet-600"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
