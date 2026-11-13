import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { ProductCard } from '../common/ProductCard';
import { ProductGridSkeleton } from '../common/LoadingSkeleton';

export const NewArrivals = () => {
  const { newArrivals, loading } = useProducts();

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 mb-2">
            <Sparkles size={14} />
            <span>Freshly Unveiled</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal">
            New Arrivals
          </h2>
          <p className="text-sm text-luxury-600 font-light mt-3 max-w-md mx-auto">
            Discover our newest artisan creations, featuring seasonal botanical aromas and modern sculpted handbags.
          </p>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Products */}
        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {newArrivals.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
