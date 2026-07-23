import React, { useState } from 'react';
import { ShoppingBag, ShieldCheck, Truck, RotateCcw, Headphones, Send } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { showToast } = useShop();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Thank you for subscribing! Check your inbox for exclusive discounts.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
            <Truck className="w-8 h-8 text-blue-400 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white">Free Express Shipping</h4>
              <p className="text-xs text-slate-400">On all orders over $150</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
            <ShieldCheck className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white">Secure Checkout</h4>
              <p className="text-xs text-slate-400">256-Bit SSL Encryption</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
            <RotateCcw className="w-8 h-8 text-amber-400 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white">30-Day Easy Returns</h4>
              <p className="text-xs text-slate-400">Hassle-free refunds</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
            <Headphones className="w-8 h-8 text-sky-400 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-white">24/7 AI & Live Support</h4>
              <p className="text-xs text-slate-400">Always here to assist</p>
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 py-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">AuraShop</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Discover premium lifestyle essentials, cutting-edge electronics, and modern apparel. Crafted for effortless shopping with instant delivery and secure payments.
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleSubscribe} className="pt-2 max-w-sm">
              <p className="text-xs font-semibold text-slate-200 mb-2">Subscribe for 15% off your first purchase</p>
              <div className="flex items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-800 text-white placeholder-slate-500 px-3.5 py-2 rounded-l-xl text-xs border border-slate-700 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-xl text-xs font-bold flex items-center shrink-0 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 mr-1" />
                  Join
                </button>
              </div>
            </form>
          </div>

          {/* Column 1 */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Shop Categories</h5>
            <ul className="space-y-2 text-xs">
              <li><a href="#electronics" className="hover:text-white transition-colors">Electronics & Tech</a></li>
              <li><a href="#fashion" className="hover:text-white transition-colors">Fashion & Apparel</a></li>
              <li><a href="#home" className="hover:text-white transition-colors">Home & Living</a></li>
              <li><a href="#beauty" className="hover:text-white transition-colors">Beauty & Grooming</a></li>
              <li><a href="#sports" className="hover:text-white transition-colors">Sports & Gear</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Customer Care</h5>
            <ul className="space-y-2 text-xs">
              <li><span className="hover:text-white transition-colors cursor-pointer">Order Tracking</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Shipping & GST Rates</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Returns & Exchanges</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy & Cookie Policy</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Accepted Payments</h5>
            <p className="text-xs text-slate-400 mb-3">100% Verified Secure Gateway</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] font-bold text-indigo-300">Razorpay</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] font-bold text-emerald-300">UPI Pay</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] font-bold text-amber-300">Cash on Delivery</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-300">Visa / Mastercard</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} AuraShop Inc. All rights reserved.</p>
          <p className="text-slate-400">Designed with React 19, Tailwind CSS & Node.js Express</p>
        </div>
      </div>
    </footer>
  );
};
