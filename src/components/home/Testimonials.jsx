import React from 'react';
import { Star, Quote } from 'lucide-react';
import { RatingStars } from '../common/RatingStars';

export const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Aanya Sengupta",
      role: "Interior Stylist, Mumbai",
      comment: "The Amber Noir candle transformed my studio completely. The frosted amber vessel with gold foil is pure Parisian luxury. The scent lingers delicately for hours after burning.",
      rating: 5,
      product: "Amber Noir Soy Candle",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Rohit Mathur",
      role: "Verified Purchaser, Delhi",
      comment: "Gifted The Gifting Trio set to my sister for Diwali. The champagne velvet gift box and handwritten wax-sealed note made it the highlight of the celebration. 10/10 presentation.",
      rating: 5,
      product: "The Gifting Trio Set",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Zoya Alvi",
      role: "Fashion Editor, Bangalore",
      comment: "The Elysian Italian Leather Tote is an everyday masterpiece. The grain texture, gold hardware, and dedicated padded laptop sleeve exceed the quality of international brands twice the price.",
      rating: 5,
      product: "The Elysian Leather Tote",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-luxury-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Words of Appreciation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal">
            Voices of Elegance
          </h2>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="relative p-8 rounded-3xl bg-luxury-50/70 border border-luxury-100 flex flex-col justify-between hover:shadow-luxury transition-all duration-300"
            >
              <Quote size={32} className="text-luxury-300 mb-4 opacity-50" />
              
              <div className="space-y-4">
                <RatingStars rating={rev.rating} size={15} showNumber={false} />
                <p className="text-sm text-luxury-700 font-light leading-relaxed italic">
                  "{rev.comment}"
                </p>
                <p className="text-[11px] font-medium text-luxury-500 uppercase tracking-wider">
                  Purchased: {rev.product}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-luxury-200/60">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border border-luxury-300"
                />
                <div>
                  <h4 className="font-serif text-base text-luxury-900 font-semibold">{rev.name}</h4>
                  <p className="text-xs text-luxury-400 font-light">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
