import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, ArrowRight, Sparkles } from 'lucide-react';
import { RevealOnScroll } from '../common/RevealOnScroll';

export const PromoBanner = () => {
  return (
    <section className="py-16 sm:py-20 bg-luxury-900 text-white relative overflow-hidden">
      
      {/* Background imagery with luxury overlay */}
      <div className="absolute inset-0 opacity-20 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1800&q=80"
          alt="Gifting banner background"
          className="w-full h-full object-cover animate-ken-burns"
        />
      </div>

      {/* Subtle warm ambient glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[32rem] h-[32rem] rounded-full bg-champagne/10 blur-3xl pointer-events-none animate-orb-drift" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <RevealOnScroll delay={60}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-luxury-800/80 border border-luxury-700 text-luxury-300 text-xs font-semibold uppercase tracking-widest mb-6 animate-glow-pulse">
            <Gift size={14} className="text-luxury-400" />
            <span>Curated Festive & Birthday Gifting</span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={160}>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight mb-6">
            Make Every Moment Special
          </h2>
        </RevealOnScroll>

        <RevealOnScroll delay={260}>
          <p className="text-base sm:text-lg text-luxury-200 font-light max-w-2xl mx-auto mb-8 leading-relaxed">
            From signature trio candle gift sets to monogrammed leather goods, create unforgettable memories for the ones you love with complimentary luxury gift packaging.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={360}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/candles?subCategory=gift"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-luxury-500 hover:bg-luxury-600 text-white rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-luxury hover:-translate-y-0.5 luxury-shimmer group"
            >
              <span>Explore Collection</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/handbags"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border border-luxury-600 hover:bg-luxury-800 text-luxury-100 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>View Handbag Gifts</span>
            </Link>
          </div>
        </RevealOnScroll>

      </div>
    </section>
  );
};

