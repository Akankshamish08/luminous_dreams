import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/common/ProductCard';
import { ProductGridSkeleton } from '../components/common/LoadingSkeleton';
import { EmptyState } from '../components/common/EmptyState';
import { formatCurrency } from '../utils/formatters';

export const HandbagsPage = () => {
  const { handbags, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSubCat = searchParams.get('subCategory') || 'all';

  const [selectedSubCat, setSelectedSubCat] = useState(initialSubCat);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [maxPrice, setMaxPrice] = useState(12000);
  const [isPriceFilterOpen, setIsPriceFilterOpen] = useState(false);

  const subCategories = [
    { id: 'all', label: 'All Handbags' },
    { id: 'tote', label: 'Tote Bags' },
    { id: 'shoulder', label: 'Shoulder Bags' },
    { id: 'sling', label: 'Sling Bags' },
    { id: 'party', label: 'Party Handbags' },
  ];

  // Filtering & Sorting
  const filteredBags = useMemo(() => {
    return handbags.filter((item) => {
      // Subcategory filter
      if (selectedSubCat !== 'all' && item.subCategory?.toLowerCase() !== selectedSubCat.toLowerCase()) {
        return false;
      }
      // Price filter
      const effectivePrice = item.discountPrice || item.price;
      if (effectivePrice > maxPrice) {
        return false;
      }
      // Search filter
      if (searchTerm.trim() !== '') {
        const q = searchTerm.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description?.toLowerCase().includes(q);
        const matchesColor = item.colors?.some(c => c.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesColor) return false;
      }
      return true;
    }).sort((a, b) => {
      const priceA = a.discountPrice || a.price;
      const priceB = b.discountPrice || b.price;
      if (sortBy === 'price-low') return priceA - priceB;
      if (sortBy === 'price-high') return priceB - priceA;
      if (sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.rating * (b.reviewCount || 1)) - (a.rating * (a.reviewCount || 1));
    });
  }, [handbags, selectedSubCat, maxPrice, searchTerm, sortBy]);

  const handleSubCatChange = (id) => {
    setSelectedSubCat(id);
    if (id === 'all') {
      searchParams.delete('subCategory');
    } else {
      searchParams.set('subCategory', id);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            The Leather Atelier
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-luxury-950 font-normal">
            Artisanal Handbags
          </h1>
          <p className="text-sm sm:text-base text-luxury-600 font-light mt-3 max-w-xl mx-auto leading-relaxed">
            Italian grain leather totes, sculptured crescent shoulder bags, elegant crossbody slings and gilded evening clutches.
          </p>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-luxury-200 mb-8 sm:mb-12">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* SubCategory Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              {subCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleSubCatChange(cat.id)}
                  className={`text-xs uppercase tracking-wider px-4 py-2.5 rounded-full font-medium transition-all shrink-0 ${
                    selectedSubCat === cat.id
                      ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                      : 'bg-luxury-100/70 text-luxury-700 hover:bg-luxury-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search, Sorting & Price Filter toggle */}
            <div className="flex items-center gap-3">
              
              {/* Search Bar */}
              <div className="relative flex-1 sm:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter by color or style..."
                  className="w-full text-xs pl-9 pr-4 py-2.5 rounded-xl bg-luxury-50 border border-luxury-200 text-luxury-900 placeholder:text-luxury-400 focus:outline-none focus:border-luxury-500 font-sans"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-luxury-400 hover:text-luxury-700"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Sorting Dropdown */}
              <div className="relative shrink-0">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs pl-3 pr-8 py-2.5 rounded-xl bg-luxury-50 border border-luxury-200 text-luxury-800 focus:outline-none focus:border-luxury-500 font-medium cursor-pointer"
                >
                  <option value="popularity">Sort: Most Popular</option>
                  <option value="newest">Sort: New Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Price Filter Toggle */}
              <button
                onClick={() => setIsPriceFilterOpen(!isPriceFilterOpen)}
                className={`p-2.5 rounded-xl border transition-colors flex items-center gap-1.5 text-xs font-medium ${
                  isPriceFilterOpen ? 'bg-luxury-900 text-white border-luxury-900' : 'bg-luxury-50 text-luxury-800 border-luxury-200 hover:bg-luxury-100'
                }`}
              >
                <SlidersHorizontal size={16} />
                <span className="hidden sm:inline">Price</span>
              </button>

            </div>

          </div>

          {/* Price Range Slider Box */}
          {isPriceFilterOpen && (
            <div className="mt-4 pt-4 border-t border-luxury-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
              <div className="flex-1 max-w-sm">
                <div className="flex justify-between text-xs text-luxury-600 mb-1">
                  <span>Max Price:</span>
                  <span className="font-semibold text-luxury-900">{formatCurrency(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="12000"
                  step="250"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-luxury-600 cursor-pointer"
                />
              </div>
              <span className="text-xs text-luxury-500">
                Showing <strong>{filteredBags.length}</strong> handbags
              </span>
            </div>
          )}

        </div>

        {/* Product Grid */}
        {loading ? (
          <ProductGridSkeleton count={6} />
        ) : filteredBags.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredBags.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No Handbags Found"
            description="Try selecting another silhouette or reset your price limit."
            actionText="View All Handbags"
            actionLink="#"
            icon={Sparkles}
          />
        )}

      </div>
    </div>
  );
};
