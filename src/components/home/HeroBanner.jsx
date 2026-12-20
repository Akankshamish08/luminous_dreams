import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Award, Heart } from 'lucide-react';

export const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-luxury-100 via-luxury-50 to-luxury-100/60 pt-12 pb-20 lg:pt-20 lg:pb-32">
      
      {/* Decorative ambient blurred orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-luxury-300/25 blur-3xl pointer-events-none animate-orb-drift" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-champagne-light/35 blur-3xl pointer-events-none animate-orb-drift-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Typography */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-luxury-200 shadow-sm backdrop-blur-sm animate-hero-up"
              style={{ animationDelay: '60ms' }}
            >
              <Sparkles size={14} className="text-luxury-500 animate-pulse" />
              <span className="text-[11px] font-semibold tracking-widest uppercase text-luxury-800">
                The New Season Edit 2026
              </span>
            </div>

            <h1
              className="font-serif text-4xl sm:text-6xl lg:text-7xl text-luxury-950 font-normal leading-[1.1] tracking-tight animate-hero-up"
              style={{ animationDelay: '180ms' }}
            >
              Bring Beauty Into <br />
              <span className="italic font-light text-luxury-700">Every Moment</span>
            </h1>

            <p
              className="text-base sm:text-lg lg:text-xl text-luxury-700 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed animate-hero-up"
              style={{ animationDelay: '300ms' }}
            >
              Discover thoughtfully curated candles and timeless handbags designed to make everyday moments special.
            </p>

            {/* Action Buttons */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2 animate-hero-up"
              style={{ animationDelay: '420ms' }}
            >
              <Link
                to="/candles"
                className="w-full sm:w-auto btn-luxury rounded-xl shadow-lg hover:shadow-luxury-lg hover:-translate-y-0.5 luxury-shimmer group"
              >
                <span>Explore Candles</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/handbags"
                className="w-full sm:w-auto btn-luxury-outline rounded-xl bg-white/60 hover:bg-luxury-900 hover:-translate-y-0.5 group"
              >
                <span>Shop Handbags</span>
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Brand Proof / Micro Stats */}
            <div
              className="pt-8 border-t border-luxury-200/70 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 animate-hero-up"
              style={{ animationDelay: '560ms' }}
            >
              <div className="transition-transform duration-300 hover:-translate-y-0.5">
                <p className="font-serif text-2xl sm:text-3xl text-luxury-900 font-normal">100%</p>
                <p className="text-[11px] sm:text-xs text-luxury-500 uppercase tracking-wider font-light mt-0.5">Organic Soy & Leather</p>
              </div>
              <div className="transition-transform duration-300 hover:-translate-y-0.5">
                <p className="font-serif text-2xl sm:text-3xl text-luxury-900 font-normal">60+ hrs</p>
                <p className="text-[11px] sm:text-xs text-luxury-500 uppercase tracking-wider font-light mt-0.5">Aromatherapy Burn</p>
              </div>
              <div className="transition-transform duration-300 hover:-translate-y-0.5">
                <p className="font-serif text-2xl sm:text-3xl text-luxury-900 font-normal">4.9 ★</p>
                <p className="text-[11px] sm:text-xs text-luxury-500 uppercase tracking-wider font-light mt-0.5">Customer Rating</p>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Feature Image - Candle */}
              <div
                className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white group animate-hero-scale"
                style={{ animationDelay: '220ms' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=85"
                  alt="Amber Noir Luxury Candle"
                  className="w-full h-full object-cover object-center animate-hero-image transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white transition-transform duration-500 group-hover:-translate-y-1">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-luxury-200 block mb-1">
                    Signature Candle
                  </span>
                  <h3 className="font-serif text-2xl font-light">Amber Noir & Cedar</h3>
                </div>
              </div>

              {/* Overlapping Secondary Card - Handbag */}
              <div
                className="absolute -bottom-8 -left-2 sm:-left-10 w-44 sm:w-60 animate-hero-up"
                style={{ animationDelay: '520ms' }}
              >
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-2xl border border-luxury-200/80 animate-float-slow hover:[animation-play-state:paused] transition-shadow duration-300 hover:shadow-luxury-lg">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-luxury-100 group">
                    <img
                      src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&q=80"
                      alt="Artisanal Handbag"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-luxury-900 font-serif">The Elysian Tote</p>
                      <p className="text-[10px] text-luxury-500">Fine Italian Grain</p>
                    </div>
                    <Link
                      to="/handbags"
                      className="w-7 h-7 rounded-full bg-luxury-900 text-white flex items-center justify-center hover:bg-luxury-700 hover:scale-110 transition-all"
                    >
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Quality Seal */}
              <div
                className="absolute -top-4 -right-4 sm:-right-6 animate-hero-scale"
                style={{ animationDelay: '640ms' }}
              >
                <div className="bg-white/90 backdrop-blur-md rounded-2xl py-2 px-3.5 shadow-lg border border-luxury-200/80 flex items-center gap-2 animate-float-delayed animate-glow-pulse">
                  <Award size={18} className="text-luxury-500" />
                  <span className="text-xs font-medium text-luxury-900">Artisan Crafted</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

