import React, { useEffect, useState } from 'react';
import { Product, Category } from '../types';
import { api } from '../services/api';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import {
  Sparkles,
  ArrowRight,
  ShoppingBag,
  TrendingUp,
  Star,
  Tag,
  ShieldCheck,
  Zap,
  Flame,
  Clock,
  ThumbsUp,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { updateFilters } = useShop();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prods, cats] = await Promise.all([api.getProducts(), api.getCategories()]);
        setFeaturedProducts(prods.filter(p => p.isFeatured).slice(0, 4));
        setBestSellers(prods.filter(p => p.isBestSeller).slice(0, 4));
        setNewArrivals(prods.filter(p => p.isNewArrival).slice(0, 4));
        setCategories(cats);
      } catch (err) {
        console.error('Error fetching home data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCategoryClick = (catName: string) => {
    updateFilters({ category: catName });
    onNavigate('shop');
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Banner Section */}
      <section className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-8 sm:p-12 md:p-16 border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-bold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Summer 2026 Professional Collection</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Elevate Your Everyday <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
              Tech & Lifestyle Aesthetics
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Discover curated luxury acoustics, organic activewear, and ambient home essentials. Free express shipping on orders over $150.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => onNavigate('shop')}
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md flex items-center space-x-2 transition-transform hover:scale-105 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore Full Catalog</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => handleCategoryClick('Electronics')}
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs sm:text-sm transition-all"
            >
              Shop Electronics
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-xs">
            <div>
              <p className="text-lg font-extrabold text-white">500+</p>
              <p className="text-slate-400">Curated Items</p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-white">24h</p>
              <p className="text-slate-400">Fast Dispatch</p>
            </div>
            <div>
              <p className="text-lg font-extrabold text-white">4.9★</p>
              <p className="text-slate-400">Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Shop By Category</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Browse tailored collections for every mood</p>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.name)}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:shadow-md transition-all duration-300"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-4 flex flex-col justify-end text-white">
                <h3 className="font-bold text-sm group-hover:text-blue-300 transition-colors">{cat.name}</h3>
                <p className="text-[10px] text-slate-300">{cat.itemCount || 0} Products</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-800 p-8 text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-600">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
            Limited Time Offer
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">Save 20% On Your First Order</h2>
          <p className="text-xs text-blue-100 max-w-lg">
            Use promo code <strong className="underline underline-offset-4">WELCOME20</strong> at checkout to unlock instant savings across all product lines.
          </p>
        </div>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 rounded-xl bg-white text-blue-900 font-extrabold text-xs hover:bg-slate-100 shadow-md shrink-0 transition-transform hover:scale-105"
        >
          Claim Discount Now
        </button>
      </section>

      {/* Featured Products */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-rose-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Featured Handpicks</h2>
          </div>
          <button
            onClick={() => onNavigate('shop')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center"
          >
            <span>See More</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Best Sellers */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Best Selling Products</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {bestSellers.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="rounded-3xl bg-slate-100 dark:bg-slate-900/60 p-8 sm:p-12 border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Loved By 10,000+ Happy Customers</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Real reviews from verified buyers around the globe</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center space-x-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
              "The AuraSound ANC headphones exceeded all my expectations! Soundstage is pristine and delivery arrived in under 48 hours."
            </p>
            <div className="flex items-center space-x-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250" className="w-7 h-7 rounded-full object-cover" alt="" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Sophia Martinez</p>
                <p className="text-[10px] text-slate-400">Verified Purchaser</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center space-x-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
              "Outstanding customer support! The AI Assistant helped me pick the right hoodie size and code WELCOME20 saved me $20!"
            </p>
            <div className="flex items-center space-x-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250" className="w-7 h-7 rounded-full object-cover" alt="" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Marcus Vance</p>
                <p className="text-[10px] text-slate-400">Verified Purchaser</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center space-x-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
              "Razorpay and UPI checkout was instant. Loved the PDF Tax Invoice download and live order tracking!"
            </p>
            <div className="flex items-center space-x-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250" className="w-7 h-7 rounded-full object-cover" alt="" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Elena Rostova</p>
                <p className="text-[10px] text-slate-400">Verified Purchaser</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
