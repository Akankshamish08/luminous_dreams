import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Feather, Flame, HeartHandshake } from 'lucide-react';
import { RevealOnScroll } from '../common/RevealOnScroll';

export const BrandStory = () => {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-luxury-100 to-luxury-50 relative overflow-hidden">
      
      {/* Decorative floral/candle silhouette background */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-champagne-light/20 blur-3xl pointer-events-none animate-orb-drift-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Showcase (Images) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 relative">
              <div className="space-y-4 sm:space-y-6">
                <RevealOnScroll variant="zoom-in" delay={100}>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-luxury-200">
                    <img
                      src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80"
                      alt="Candle making craftsmanship"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </RevealOnScroll>
                <RevealOnScroll delay={260}>
                  <div className="p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-luxury-200 shadow-sm text-center hover:shadow-luxury transition-shadow duration-300">
                    <p className="font-serif text-2xl text-luxury-900">100%</p>
                    <p className="text-xs text-luxury-500 uppercase tracking-widest mt-1">Small Batch Artistry</p>
                  </div>
                </RevealOnScroll>
              </div>

              <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12">
                <RevealOnScroll delay={200}>
                  <div className="p-5 rounded-2xl bg-luxury-900 text-luxury-50 shadow-lg text-center animate-float-slow">
                    <p className="font-serif text-2xl text-champagne">Maison</p>
                    <p className="text-xs text-luxury-300 uppercase tracking-widest mt-1">Heritage Design</p>
                  </div>
                </RevealOnScroll>
                <RevealOnScroll variant="zoom-in" delay={320}>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-luxury-200">
                    <img
                      src="https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=700&q=80"
                      alt="Leather handbag detailing"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <RevealOnScroll variant="fade-left" delay={100}>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500">
                <Sparkles size={14} />
                <span>Our Philosophy</span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-left" delay={180}>
              <h2 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal leading-tight">
                A Little Luxury in <br />
                <span className="italic text-luxury-700">Every Detail</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-left" delay={260}>
              <p className="text-base sm:text-lg text-luxury-700 font-light leading-relaxed">
                Luminous Dreams celebrates the beauty of thoughtful gifting, elegant accessories and little luxuries that make life brighter.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="fade-left" delay={320}>
              <p className="text-sm text-luxury-600 font-light leading-relaxed">
                Founded on the belief that everyday rituals deserve grandeur, each scented candle is hand-poured with pure botanicals and organic soy wax, while our handbags are sculpted from premium responsibly sourced leathers to accompany you with quiet elegance through every season.
              </p>
            </RevealOnScroll>

            {/* Feature Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <RevealOnScroll delay={360}>
                <div className="p-4 rounded-xl bg-white border border-luxury-200/80 text-left h-full hover:shadow-luxury hover:-translate-y-1 transition-all duration-300">
                  <Flame size={20} className="text-luxury-600 mb-2" />
                  <h4 className="font-serif text-sm font-semibold text-luxury-900">Soot-Free Burn</h4>
                  <p className="text-xs text-luxury-500 mt-1">Lead-free cotton and crackling wood wicks.</p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={450}>
                <div className="p-4 rounded-xl bg-white border border-luxury-200/80 text-left h-full hover:shadow-luxury hover:-translate-y-1 transition-all duration-300">
                  <Feather size={20} className="text-luxury-600 mb-2" />
                  <h4 className="font-serif text-sm font-semibold text-luxury-900">Artisan Leather</h4>
                  <p className="text-xs text-luxury-500 mt-1">Full grain and luxurious durable finishes.</p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={540}>
                <div className="p-4 rounded-xl bg-white border border-luxury-200/80 text-left h-full hover:shadow-luxury hover:-translate-y-1 transition-all duration-300">
                  <HeartHandshake size={20} className="text-luxury-600 mb-2" />
                  <h4 className="font-serif text-sm font-semibold text-luxury-900">Bespoke Gifting</h4>
                  <p className="text-xs text-luxury-500 mt-1">Velvet ribbon, custom seals & hand notes.</p>
                </div>
              </RevealOnScroll>
            </div>

            <RevealOnScroll delay={600} className="pt-4">
              <Link to="/about" className="btn-luxury rounded-xl luxury-shimmer hover:-translate-y-0.5">
                Read Our Story
              </Link>
            </RevealOnScroll>

          </div>

        </div>
      </div>
    </section>
  );
};

