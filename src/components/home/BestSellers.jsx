import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { ProductCard } from '../common/ProductCard';
import { ProductGridSkeleton } from '../common/LoadingSkeleton';
import { RevealOnScroll } from '../common/RevealOnScroll';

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
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
              Most Adored Creations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal">
              Best Sellers
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 border-b border-luxury-200 pb-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('all')}
              className={`text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 ${
                activeTab === 'all'
                  ? 'bg-luxury-900 text-luxury-50 shadow-sm scale-105'
                  : 'text-luxury-600 hover:text-luxury-900 hover:bg-luxury-100'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setActiveTab('candles')}
              className={`text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 ${
                activeTab === 'candles'
                  ? 'bg-luxury-900 text-luxury-50 shadow-sm scale-105'
                  : 'text-luxury-600 hover:text-luxury-900 hover:bg-luxury-100'
              }`}
            >
              Candles
            </button>
            <button
              onClick={() => setActiveTab('handbags')}
              className={`text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 ${
                activeTab === 'handbags'
                  ? 'bg-luxury-900 text-luxury-50 shadow-sm scale-105'
                  : 'text-luxury-600 hover:text-luxury-900 hover:bg-luxury-100'
              }`}
            >
              Handbags
            </button>
          </div>
        </RevealOnScroll>

        {/* Product Grid */}
        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <RevealOnScroll variant="fade" duration={500}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {filtered.slice(0, 4).map((product, index) => (
                <div
                  key={`${activeTab}-${product.id}`}
                  className="animate-tab-in transition-transform duration-300 hover:-translate-y-1"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </RevealOnScroll>
        )}

        {/* View All Link */}
        <RevealOnScroll delay={200} className="text-center mt-12 sm:mt-16">
          <Link
            to={activeTab === 'handbags' ? '/handbags' : '/candles'}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-luxury-900 hover:text-luxury-600 border-b-2 border-luxury-900 hover:border-luxury-600 pb-1 transition-all group"
          >
            <span>View Full Collection</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </RevealOnScroll>

      </div>
    </section>
  );
};

