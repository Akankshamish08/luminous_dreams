import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Feather, Award, Shield, ArrowRight } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="bg-luxury-50/50 min-h-screen py-12 sm:py-20 animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            The Maison Heritage
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-luxury-950 font-normal leading-tight">
            A Symphony of Fragrance <br />& Artisanal Leather
          </h1>
          <p className="text-base sm:text-lg text-luxury-600 font-light mt-4 leading-relaxed">
            Luminous Dreams was born from a singular passion: to elevate everyday moments into poetic rituals through handcrafted luxury candles and timeless accessories.
          </p>
          <div className="w-16 h-0.5 bg-luxury-400 mx-auto mt-6" />
        </div>

        {/* Narrative Section 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 sm:mb-28">
          <div className="lg:col-span-6 space-y-6 text-luxury-700 font-light leading-relaxed">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-luxury-500">
              Our Origin
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-luxury-950 font-normal">
              Where Fire Meets Form
            </h2>
            <p>
              Founded with heart and passion in India by <strong className="font-medium text-luxury-900">Bhawna &amp; Abhishek</strong>, Luminous Dreams returns to the deliberate, reverent pace of true artisanship. We believe that an evocative scent can resurrect forgotten memories, soften the tension of a hectic day, and sanctify your living space.
            </p>
            <p>
              Simultaneously, we craft leather handbags that honor the elegance of classic European silhouettes while accommodating the fluid requirements of modern living. Every seam, burnished edge, and metal fastener is deliberate.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=1000&q=80"
                alt="Artisan Candle pouring"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Values 3-Col Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-luxury-200/80 shadow-sm mb-20 sm:mb-28">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-luxury-500 block mb-1">
              Guiding Pillars
            </span>
            <h3 className="font-serif text-3xl text-luxury-950 font-normal">
              Our Commitments
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3 p-4">
              <div className="w-14 h-14 rounded-2xl bg-luxury-100 text-luxury-600 flex items-center justify-center mx-auto">
                <Feather size={24} />
              </div>
              <h4 className="font-serif text-xl text-luxury-900 font-medium">100% Botanical Soy</h4>
              <p className="text-xs text-luxury-500 font-light leading-relaxed">
                Poured with clean-burning biodegradable soy wax, lead-free wicks, and IFRA certified luxury fragrance oils.
              </p>
            </div>

            <div className="space-y-3 p-4">
              <div className="w-14 h-14 rounded-2xl bg-luxury-100 text-luxury-600 flex items-center justify-center mx-auto">
                <Award size={24} />
              </div>
              <h4 className="font-serif text-xl text-luxury-900 font-medium">Bespoke Italian Leather</h4>
              <p className="text-xs text-luxury-500 font-light leading-relaxed">
                Sourced from ethically certified tanneries. Supple grain finishes engineered for enduring grace.
              </p>
            </div>

            <div className="space-y-3 p-4">
              <div className="w-14 h-14 rounded-2xl bg-luxury-100 text-luxury-600 flex items-center justify-center mx-auto">
                <Heart size={24} />
              </div>
              <h4 className="font-serif text-xl text-luxury-900 font-medium">Uncompromising Gifting</h4>
              <p className="text-xs text-luxury-500 font-light leading-relaxed">
                Each parcel arrives wrapped in heavy champagne rigid boxes, wax stamps, and customized handwritten calligraphy.
              </p>
            </div>
          </div>
        </div>

        {/* Closing CTA */}
        <div className="text-center max-w-xl mx-auto space-y-6">
          <h3 className="font-serif text-3xl text-luxury-950 font-normal">
            Step Into the Luminous World
          </h3>
          <p className="text-sm text-luxury-600 font-light">
            Explore our curated collections of luxury candles and handbags crafted for life's most cherished moments.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/candles" className="btn-luxury rounded-xl justify-center">
              Explore Candles
            </Link>
            <Link to="/handbags" className="btn-luxury-outline rounded-xl bg-white justify-center">
              Shop Handbags
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

