import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, ArrowRight, Sparkles } from 'lucide-react';

export const PromoBanner = () => {
  return (
    <section className="py-16 sm:py-20 bg-luxury-900 text-white relative overflow-hidden">
      
      {/* Background imagery with luxury overlay */}
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1800&q=80"
          alt="Gifting banner background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-800/80 border border-luxury-700 text-luxury-300 text-xs font-semibold uppercase tracking-widest mb-6">
          <Gift size={14} className="text-luxury-400" />
          <span>Curated Festive & Birthday Gifting</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight mb-6">
          Make Every Moment Special
        </h2>

        <p className="text-base sm:text-lg text-luxury-200 font-light max-w-2xl mx-auto mb-8 leading-relaxed">
          From signature trio candle gift sets to monogrammed leather goods, create unforgettable memories for the ones you love with complimentary luxury gift packaging.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/candles?subCategory=gift"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-luxury-500 hover:bg-luxury-600 text-white rounded-xl text-xs font-semibold uppercase tracking-widest transition-all shadow-lg hover:shadow-luxury"
          >
            <span>Explore Collection</span>
            <ArrowRight size={15} />
          </Link>
          <Link
            to="/handbags"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-luxury-600 hover:bg-luxury-800 text-luxury-100 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all"
          >
            <span>View Handbag Gifts</span>
          </Link>
        </div>

      </div>
    </section>
  );
};
