import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { ProductCard } from '../common/ProductCard';
import { ProductGridSkeleton } from '../common/LoadingSkeleton';

export const BestSellers = () => {
  const { bestSellers, loading } = useProducts();
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all'
    ? bestSellers
    : bestSellers.filter(p => p.category === activeTab);

  return (
    <section className="py-16 sm:py-24 bg-luxury-50/70 border-y border-luxury-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
              Most Adored Creations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal">
              Best Sellers
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 border-b border-luxury-200 pb-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all ${
                activeTab === 'all'
                  ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                  : 'text-luxury-600 hover:text-luxury-900'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setActiveTab('candles')}
              className={`text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all ${
                activeTab === 'candles'
                  ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                  : 'text-luxury-600 hover:text-luxury-900'
              }`}
            >
              Candles
            </button>
            <button
              onClick={() => setActiveTab('handbags')}
              className={`text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all ${
                activeTab === 'handbags'
                  ? 'bg-luxury-900 text-luxury-50 shadow-sm'
                  : 'text-luxury-600 hover:text-luxury-900'
              }`}
            >
              Handbags
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filtered.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* View All Link */}
        <div className="text-center mt-12 sm:mt-16">
          <Link
            to={activeTab === 'handbags' ? '/handbags' : '/candles'}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-luxury-900 hover:text-luxury-600 border-b-2 border-luxury-900 hover:border-luxury-600 pb-1 transition-all"
          >
            <span>View Full Collection</span>
            <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </section>
  );
};
