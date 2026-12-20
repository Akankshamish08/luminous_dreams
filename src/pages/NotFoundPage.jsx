import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="bg-luxury-50 min-h-[75vh] flex items-center justify-center py-16 px-4 animate-fade-in text-center">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mx-auto mb-6">
          <Compass size={36} />
        </div>
        
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
          Page Undiscovered • 404
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl text-luxury-950 font-normal mb-3">
          Lost in the Fragrance
        </h1>

        <p className="text-sm text-luxury-600 font-light mb-8 leading-relaxed">
          The page or item you seek might have been relocated or retired. Let us guide you back to our curated sanctuary.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="w-full sm:w-auto btn-luxury rounded-xl">
            <span>Return to Home</span>
            <ArrowRight size={14} className="ml-2" />
          </Link>
          <Link to="/candles" className="w-full sm:w-auto btn-luxury-outline rounded-xl bg-white">
            <span>Explore Candles</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

