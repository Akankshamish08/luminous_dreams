import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  ChevronDown,
  RotateCcw,
  Check,
  Flame,
  Star
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/common/ProductCard';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatters';

const SCENT_OPTIONS = [
  'All Scents',
  'Rose',
  'Lavender',
  'Sandalwood',
  'Vanilla',
  'White Oud',
  'Ocean Breeze',
  'Spice Herbs',
  'Jasmine'
];

const PRICE_PRESETS = [
  { label: 'All Prices', min: 0, max: 5000 },
  { label: 'Under ₹400', min: 0, max: 400 },
  { label: '₹400 – ₹700', min: 400, max: 700 },
  { label: '₹700 – ₹1,200', min: 700, max: 1200 },
  { label: 'Above ₹1,200', min: 1200, max: 5000 }
];

export const CandlesPage = () => {
  const { candles, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubCat = searchParams.get('subCategory') || 'all';

  const [selectedSubCat, setSelectedSubCat] = useState(initialSubCat);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedScent, setSelectedScent] = useState('All Scents');
  const [sortBy, setSortBy] = useState('popularity');
  const [maxPrice, setMaxPrice] = useState(2500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const subCategories = [
    { id: 'all', label: 'All Candles' },
    { id: 'scented', label: 'Scented Candles' },
    { id: 'decorative', label: 'Decorative Candles' },
    { id: 'gift', label: 'Gift Candles' },
    { id: 'luxury', label: 'Luxury Candles' }
  ];

  // Count items per subcategory
  const subCategoryCounts = useMemo(() => {
    const counts = { all: candles.length };
    subCategories.forEach((cat) => {
      if (cat.id !== 'all') {
        counts[cat.id] = candles.filter(
          (c) => c.subCategory?.toLowerCase() === cat.id.toLowerCase()
        ).length;
      }
    });
    return counts;
  }, [candles]);

  // Filtering & Sorting
  const filteredCandles = useMemo(() => {
    return candles
      .filter((item) => {
        // Subcategory filter
        if (
          selectedSubCat !== 'all' &&
          item.subCategory?.toLowerCase() !== selectedSubCat.toLowerCase()
        ) {
          return false;
        }

        // Price filter
        const effectivePrice = item.discountPrice || item.price;
        if (effectivePrice > maxPrice) {
          return false;
        }

        // Scent filter
        if (selectedScent !== 'All Scents') {
          const hasScent = item.scents?.some((s) =>
            s.toLowerCase().includes(selectedScent.toLowerCase())
          );
          if (!hasScent) return false;
        }

        // In Stock filter
        if (inStockOnly && item.stock <= 0) {
          return false;
        }

        // Rating filter
        if (minRating > 0 && item.rating < minRating) {
          return false;
        }

        // Search filter (name, description, scents)
        if (searchTerm.trim() !== '') {
          const q = searchTerm.toLowerCase();
          const matchesName = item.name.toLowerCase().includes(q);
          const matchesDesc = item.description?.toLowerCase().includes(q);
          const matchesScent = item.scents?.some((s) =>
            s.toLowerCase().includes(q)
          );
          if (!matchesName && !matchesDesc && !matchesScent) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountPrice || a.price;
        const priceB = b.discountPrice || b.price;
        if (sortBy === 'price-low') return priceA - priceB;
        if (sortBy === 'price-high') return priceB - priceA;
        if (sortBy === 'newest')
          return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        if (sortBy === 'rating') return b.rating - a.rating;
        // Popularity / Rating
        return (
          b.rating * (b.reviewCount || 1) - a.rating * (a.reviewCount || 1)
        );
      });
  }, [
    candles,
    selectedSubCat,
    maxPrice,
    selectedScent,
    inStockOnly,
    minRating,
    searchTerm,
    sortBy
  ]);

  const handleSubCatChange = (id) => {
    setSelectedSubCat(id);
    if (id === 'all') {
      searchParams.delete('subCategory');
    } else {
      searchParams.set('subCategory', id);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSelectedSubCat('all');
    setSearchTerm('');
    setSelectedScent('All Scents');
    setSortBy('popularity');
    setMaxPrice(2500);
    setInStockOnly(false);
    setMinRating(0);
    searchParams.delete('subCategory');
    setSearchParams(searchParams);
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedSubCat !== 'all') count++;
    if (selectedScent !== 'All Scents') count++;
    if (maxPrice < 2500) count++;
    if (inStockOnly) count++;
    if (minRating > 0) count++;
    if (searchTerm.trim() !== '') count++;
    return count;
  }, [selectedSubCat, selectedScent, maxPrice, inStockOnly, minRating, searchTerm]);

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 mb-2">
            <Flame size={14} className="text-luxury-500" />
            <span>The Olfactory Sanctuary</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-luxury-950 font-normal">
            Luxury Scented Candles
          </h1>
          <p className="text-sm sm:text-base text-luxury-600 font-light mt-3 max-w-xl mx-auto leading-relaxed">
            Decorative, aromatic, and handcrafted candles poured in small batches using 100% natural organic soy wax and lead-free wicks.
          </p>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* ======================================================== */}
        {/* ENHANCED LUXURY FILTER SUITE */}
        {/* ======================================================== */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-sm border border-luxury-200/90 mb-10 transition-all">

          {/* Row 1: SubCategory Pills Bar */}
          <div className="pb-5 border-b border-luxury-100">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
              {subCategories.map((cat) => {
                const isActive = selectedSubCat === cat.id;
                const count = subCategoryCounts[cat.id] ?? 0;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSubCatChange(cat.id)}
                    className={`inline-flex items-center gap-2 text-xs uppercase tracking-wider px-5 py-2.5 rounded-full font-medium transition-all shrink-0 ${
                      isActive
                        ? 'bg-luxury-900 text-luxury-50 shadow-md ring-2 ring-luxury-900/10 scale-[1.02]'
                        : 'bg-luxury-100/70 text-luxury-700 hover:bg-luxury-200 hover:text-luxury-900'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-luxury-700 text-luxury-100'
                          : 'bg-luxury-200/80 text-luxury-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: Search, Scent, Sort & Controls Toolbar */}
          <div className="pt-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">

            {/* Left: Search & Scent Dropdown */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
              
              {/* Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-luxury-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by candle name, aroma or note..."
                  className="w-full text-xs pl-10 pr-9 py-2.5 rounded-xl bg-luxury-50/70 border border-luxury-200 text-luxury-900 placeholder:text-luxury-400 focus:outline-none focus:ring-2 focus:ring-luxury-900/10 focus:border-luxury-500 transition-all font-sans"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-400 hover:text-luxury-700 p-0.5"
                    title="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Scent Quick Selector */}
              <div className="relative shrink-0">
                <select
                  value={selectedScent}
                  onChange={(e) => setSelectedScent(e.target.value)}
                  className="w-full sm:w-auto appearance-none text-xs pl-3.5 pr-9 py-2.5 rounded-xl bg-luxury-50/70 border border-luxury-200 text-luxury-800 font-medium cursor-pointer focus:outline-none focus:border-luxury-500 hover:bg-luxury-100/60 transition-all"
                >
                  {SCENT_OPTIONS.map((scent) => (
                    <option key={scent} value={scent}>
                      {scent === 'All Scents' ? 'All Fragrance Notes' : `Scent: ${scent}`}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-400 pointer-events-none"
                />
              </div>

            </div>

            {/* Right: Sort & Expandable Filter Button */}
            <div className="flex items-center gap-3 justify-between sm:justify-end">

              {/* Sorting Dropdown */}
              <div className="relative flex-1 sm:flex-initial">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none text-xs pl-3.5 pr-9 py-2.5 rounded-xl bg-luxury-50/70 border border-luxury-200 text-luxury-800 font-medium cursor-pointer focus:outline-none focus:border-luxury-500 hover:bg-luxury-100/60 transition-all"
                >
                  <option value="popularity">Sort: Most Popular</option>
                  <option value="newest">Sort: New Arrivals</option>
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown
                  size={14}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-luxury-400 pointer-events-none"
                />
              </div>

              {/* Filter Panel Toggle Button */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                  isFilterOpen || activeFiltersCount > 0
                    ? 'bg-luxury-900 text-white border-luxury-900 shadow-sm'
                    : 'bg-luxury-50/70 text-luxury-800 border-luxury-200 hover:bg-luxury-100/80'
                }`}
              >
                <SlidersHorizontal size={15} />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-champagne text-luxury-950 font-bold text-[10px] inline-flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

            </div>

          </div>

          {/* Expandable Advanced Filter Panel */}
          {isFilterOpen && (
            <div className="mt-5 pt-5 border-t border-luxury-100 animate-fade-in space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">

                {/* Price Slider & Presets */}
                <div className="md:col-span-5 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-medium text-luxury-800 uppercase tracking-wider text-[11px]">
                      Price Range
                    </span>
                    <span className="font-semibold text-luxury-900 bg-luxury-100 px-2.5 py-1 rounded-lg">
                      Up to {formatCurrency(maxPrice)}
                    </span>
                  </div>

                  <input
                    type="range"
                    min="200"
                    max="2500"
                    step="50"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-luxury-900 cursor-pointer h-1.5 bg-luxury-200 rounded-lg"
                  />

                  {/* Quick Price Bracket Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {PRICE_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => setMaxPrice(preset.max)}
                        className={`text-[11px] px-3 py-1 rounded-lg border transition-all ${
                          maxPrice === preset.max
                            ? 'bg-luxury-900 text-white border-luxury-900 font-medium'
                            : 'bg-luxury-50 text-luxury-600 border-luxury-200 hover:bg-luxury-100'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scent Notes Quick Multi-Pills */}
                <div className="md:col-span-4 space-y-3">
                  <span className="font-medium text-luxury-800 uppercase tracking-wider text-[11px] block">
                    Curated Aroma Notes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SCENT_OPTIONS.filter((s) => s !== 'All Scents').map((scent) => {
                      const isSelected = selectedScent === scent;
                      return (
                        <button
                          key={scent}
                          onClick={() =>
                            setSelectedScent(isSelected ? 'All Scents' : scent)
                          }
                          className={`text-[11px] px-3 py-1 rounded-full border transition-all ${
                            isSelected
                              ? 'bg-luxury-900 text-white border-luxury-900 shadow-sm font-medium'
                              : 'bg-luxury-50 text-luxury-700 border-luxury-200 hover:bg-luxury-100'
                          }`}
                        >
                          {scent}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Additional Toggles */}
                <div className="md:col-span-3 space-y-3">
                  <span className="font-medium text-luxury-800 uppercase tracking-wider text-[11px] block">
                    Preferences
                  </span>

                  {/* In Stock Only Toggle */}
                  <label className="flex items-center gap-2.5 text-xs text-luxury-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={inStockOnly}
                      onChange={(e) => setInStockOnly(e.target.checked)}
                      className="rounded text-luxury-900 focus:ring-luxury-500 w-4 h-4 cursor-pointer"
                    />
                    <span>In-Stock Creations Only</span>
                  </label>

                  {/* 4.8★ & Above Toggle */}
                  <label className="flex items-center gap-2.5 text-xs text-luxury-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={minRating === 4.8}
                      onChange={(e) => setMinRating(e.target.checked ? 4.8 : 0)}
                      className="rounded text-luxury-900 focus:ring-luxury-500 w-4 h-4 cursor-pointer"
                    />
                    <span className="inline-flex items-center gap-1">
                      <span>4.8★ Top Rated Only</span>
                      <Star size={12} className="text-amber-500 fill-amber-500" />
                    </span>
                  </label>

                  {/* Reset Action */}
                  {activeFiltersCount > 0 && (
                    <div className="pt-1">
                      <button
                        onClick={handleResetFilters}
                        className="inline-flex items-center gap-1.5 text-xs text-luxury-500 hover:text-luxury-900 font-medium underline underline-offset-4 transition-colors"
                      >
                        <RotateCcw size={13} />
                        <span>Reset All Filters</span>
                      </button>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

          {/* Row 3: Active Filters Chips Bar */}
          {activeFiltersCount > 0 && (
            <div className="mt-4 pt-4 border-t border-luxury-100/80 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-luxury-500 font-medium">Active:</span>

                {selectedSubCat !== 'all' && (
                  <span className="inline-flex items-center gap-1.5 bg-luxury-100 text-luxury-900 px-3 py-1 rounded-full text-[11px] font-medium">
                    Category: {subCategories.find((c) => c.id === selectedSubCat)?.label}
                    <button
                      onClick={() => handleSubCatChange('all')}
                      className="hover:text-red-600 ml-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {selectedScent !== 'All Scents' && (
                  <span className="inline-flex items-center gap-1.5 bg-luxury-100 text-luxury-900 px-3 py-1 rounded-full text-[11px] font-medium">
                    Scent: {selectedScent}
                    <button
                      onClick={() => setSelectedScent('All Scents')}
                      className="hover:text-red-600 ml-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {maxPrice < 2500 && (
                  <span className="inline-flex items-center gap-1.5 bg-luxury-100 text-luxury-900 px-3 py-1 rounded-full text-[11px] font-medium">
                    Max: {formatCurrency(maxPrice)}
                    <button
                      onClick={() => setMaxPrice(2500)}
                      className="hover:text-red-600 ml-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {inStockOnly && (
                  <span className="inline-flex items-center gap-1.5 bg-luxury-100 text-luxury-900 px-3 py-1 rounded-full text-[11px] font-medium">
                    In Stock
                    <button
                      onClick={() => setInStockOnly(false)}
                      className="hover:text-red-600 ml-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {minRating > 0 && (
                  <span className="inline-flex items-center gap-1.5 bg-luxury-100 text-luxury-900 px-3 py-1 rounded-full text-[11px] font-medium">
                    Rating: 4.8★+
                    <button
                      onClick={() => setMinRating(0)}
                      className="hover:text-red-600 ml-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                {searchTerm && (
                  <span className="inline-flex items-center gap-1.5 bg-luxury-100 text-luxury-900 px-3 py-1 rounded-full text-[11px] font-medium">
                    Keyword: "{searchTerm}"
                    <button
                      onClick={() => setSearchTerm('')}
                      className="hover:text-red-600 ml-0.5"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}

                <button
                  onClick={handleResetFilters}
                  className="text-luxury-500 hover:text-luxury-900 underline underline-offset-2 text-[11px] ml-2 font-medium"
                >
                  Clear all
                </button>
              </div>

              <div className="text-luxury-500 text-xs font-light">
                Showing <strong className="text-luxury-900 font-semibold">{filteredCandles.length}</strong> of{' '}
                <strong className="text-luxury-900 font-semibold">{candles.length}</strong> creations
              </div>
            </div>
          )}

        </div>

        {/* Product Count (when no active filters) */}
        {activeFiltersCount === 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-luxury-500 mb-6 px-1">
            <span>
              Showing all <strong className="text-luxury-900 font-semibold">{filteredCandles.length}</strong> artisanal candle creations
            </span>
            <span className="text-[11px] text-luxury-400 uppercase tracking-wider hidden sm:inline">
              100% Hand-poured Natural Wax
            </span>
          </div>
        )}

        {/* Product Grid */}
        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : filteredCandles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredCandles.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Candles Found"
            description="We couldn't find any creations matching your chosen filters. Try adjusting your aroma note, price range, or search keywords."
            actionText="Reset All Filters"
            onAction={handleResetFilters}
            icon={Sparkles}
          />
        )}

      </div>
    </div>
  );
};
