import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { RevealOnScroll } from '../common/RevealOnScroll';

export const CategoryBanners = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Curated Universes
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal">
            Signature Collections
          </h2>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4 gold-rule" />
        </RevealOnScroll>

        {/* Two Large Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          
          {/* Card 1: Candles */}
          <RevealOnScroll variant="fade-right" delay={100} className="h-full">
            <div className="group relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[16/11] shadow-lg hover:shadow-luxury-lg border border-luxury-200 transition-all duration-500 hover:-translate-y-1">
              <img
                src="https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1200&q=85"
                alt="Discover Our Candles"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Elegant dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent transition-opacity group-hover:from-black/85" />

              {/* Content overlay */}
              <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <span className="text-xs font-semibold tracking-widest uppercase text-luxury-300 mb-2">
                  Pure Soy & Essential Oils
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-3">
                  Discover Our Candles
                </h3>
                <p className="text-sm text-luxury-200 font-light max-w-md mb-6 leading-relaxed">
                  Elevate your personal atmosphere with decorative, aromatic, and handcrafted gift candles poured with exquisite botanical essences.
                </p>
                <div>
                  <Link
                    to="/candles"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-luxury-950 rounded-xl text-xs font-semibold tracking-widest uppercase hover:bg-luxury-100 transition-colors shadow-md luxury-shimmer group/btn"
                  >
                    <span>Shop Now</span>
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 2: Handbags */}
          <RevealOnScroll variant="fade-left" delay={220} className="h-full">
            <div className="group relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-[16/11] shadow-lg hover:shadow-luxury-lg border border-luxury-200 transition-all duration-500 hover:-translate-y-1">
              <img
                src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85"
                alt="Explore Our Handbags"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Elegant dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent transition-opacity group-hover:from-black/85" />

              {/* Content overlay */}
              <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <span className="text-xs font-semibold tracking-widest uppercase text-luxury-300 mb-2">
                  Handcrafted Fine Leather
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-3">
                  Explore Our Handbags
                </h3>
                <p className="text-sm text-luxury-200 font-light max-w-md mb-6 leading-relaxed">
                  Sculptural silhouettes, Italian leather totes, crossbody slings and gilded evening clutches designed for timeless sophistication.
                </p>
                <div>
                  <Link
                    to="/handbags"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-luxury-950 rounded-xl text-xs font-semibold tracking-widest uppercase hover:bg-luxury-100 transition-colors shadow-md luxury-shimmer group/btn"
                  >
                    <span>Shop Now</span>
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>

        </div>

      </div>
    </section>
  );
};

