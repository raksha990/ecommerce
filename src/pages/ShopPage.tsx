import React, { useState, useEffect } from 'react';
import { Product, Category } from '../types';
import { api } from '../services/api';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import {
  Search,
  Filter,
  SlidersHorizontal,
  X,
  Star,
  Grid,
  List,
  RotateCcw,
  Tag,
  Check,
} from 'lucide-react';

export const ShopPage: React.FC = () => {
  const { filters, updateFilters, resetFilters } = useShop();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const cats = await api.getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Error fetching categories', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      try {
        const list = await api.getProducts({
          search: filters.search,
          category: filters.category,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          rating: filters.rating,
          sortBy: filters.sortBy,
        });
        setProducts(list);
      } catch (err) {
        console.error('Error loading products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFilteredProducts();
  }, [filters]);

  const brands = ['All', 'AuraSound', 'PulseTrack', 'UrbanFlex', 'Lumina Home', 'Botanica Organics', 'AeroStride', 'Zenith Tech'];

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Product Catalog</h1>
          <p className="text-xs text-slate-400 mt-1">Discover high quality, handpicked essentials with fast delivery</p>
        </div>
        <div className="flex items-center space-x-2 bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-xl text-xs font-semibold transition-colors ${
              viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-xl text-xs font-semibold transition-colors ${
              viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 shrink-0 space-y-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm h-fit">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center">
              <Filter className="w-4 h-4 mr-2 text-blue-600" /> Filters
            </h3>
            <button
              onClick={resetFilters}
              className="text-[11px] text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center font-semibold"
            >
              <RotateCcw className="w-3 h-3 mr-1" /> Reset
            </button>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Category</h4>
            <div className="space-y-1 text-xs">
              <button
                onClick={() => updateFilters({ category: 'All' })}
                className={`w-full text-left py-1.5 px-3 rounded-xl transition-colors ${
                  filters.category === 'All'
                    ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateFilters({ category: cat.name })}
                  className={`w-full text-left py-1.5 px-3 rounded-xl transition-colors ${
                    filters.category === cat.name
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Max Price</h4>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">${filters.maxPrice}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              step="10"
              value={filters.maxPrice}
              onChange={(e) => updateFilters({ maxPrice: Number(e.target.value) })}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* Brand Filter */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Brand</h4>
            <div className="space-y-1 max-h-40 overflow-y-auto text-xs">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => updateFilters({ brand: b })}
                  className={`w-full text-left py-1.5 px-3 rounded-xl transition-colors flex items-center justify-between ${
                    filters.brand === b
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{b}</span>
                  {filters.brand === b && <Check className="w-3.5 h-3.5 text-blue-600" />}
                </button>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Minimum Rating</h4>
            <div className="space-y-1 text-xs">
              {[4, 3, 2].map((r) => (
                <button
                  key={r}
                  onClick={() => updateFilters({ rating: filters.rating === r ? 0 : r })}
                  className={`w-full text-left py-1.5 px-3 rounded-xl transition-colors flex items-center space-x-1 ${
                    filters.rating === r
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{r} Stars & Above</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Product Grid Column */}
        <main className="flex-1 space-y-6">
          {/* Controls Bar: Sort, Search Pill, Mobile Filter Toggle */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center"
            >
              <SlidersHorizontal className="w-4 h-4 mr-1.5 text-indigo-600" /> Filters
            </button>

            <div className="text-xs text-slate-500 font-medium">
              Showing <strong className="text-slate-900 dark:text-white">{products.length}</strong> products
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-500 font-medium hidden sm:inline">Sort By:</span>
              <select
                value={filters.sortBy}
                onChange={(e) => updateFilters({ sortBy: e.target.value as any })}
                className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-semibold px-3 py-2 rounded-xl border border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Active Filter Badges */}
          {(filters.search || filters.category !== 'All' || filters.brand !== 'All' || filters.rating > 0) && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-medium">Active Filters:</span>
              {filters.search && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-semibold">
                  "{filters.search}"
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => updateFilters({ search: '' })} />
                </span>
              )}
              {filters.category !== 'All' && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-semibold">
                  {filters.category}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => updateFilters({ category: 'All' })} />
                </span>
              )}
              {filters.brand !== 'All' && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-semibold">
                  {filters.brand}
                  <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => updateFilters({ brand: 'All' })} />
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-rose-600 font-bold hover:underline"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Product Grid / Loading State / Empty state */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-80 rounded-3xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-4">
              <Search className="w-12 h-12 mx-auto text-slate-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No products found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try adjusting your search criteria or price filters to see more results.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
