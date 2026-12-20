import React from 'react';
import { createPortal } from 'react-dom';
import { Sparkles } from 'lucide-react';

const LoaderContent = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center text-center px-6">
    {/* Concentric luxury rings with warm glowing core */}
    <div className="relative w-16 h-16 mb-5 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-2 border-luxury-200/80" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-luxury-900 border-r-luxury-500 animate-loader-spin" />
      <div className="absolute inset-2 rounded-full border border-transparent border-b-champagne border-l-luxury-400 animate-loader-spin-reverse" />
      <div className="w-7 h-7 rounded-full bg-luxury-900/5 flex items-center justify-center animate-pulse">
        <Sparkles size={15} className="text-luxury-600" />
      </div>
    </div>

    <span className="font-serif text-xl sm:text-2xl text-luxury-950 tracking-wide">
      Luminous Dreams
    </span>
    <p className="text-xs uppercase tracking-[0.22em] text-luxury-500 mt-1.5 font-medium">
      {message}
    </p>
  </div>
);

export const LuxuryLoader = ({
  message = 'Loading...',
  mode = 'section', // 'overlay' | 'fullScreen' | 'section' | 'inline'
  className = '',
}) => {
  if (mode === 'inline') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`flex items-center justify-center gap-3 py-8 text-luxury-600 ${className}`}
      >
        <div className="relative w-5 h-5 shrink-0">
          <div className="absolute inset-0 rounded-full border-2 border-luxury-200" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-luxury-900 animate-loader-spin" />
        </div>
        <span className="text-xs uppercase tracking-widest font-medium">{message}</span>
      </div>
    );
  }

  if (mode === 'fullScreen') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`min-h-screen flex items-center justify-center bg-luxury-50 ${className}`}
      >
        <LoaderContent message={message} />
      </div>
    );
  }

  if (mode === 'overlay') {
    return createPortal(
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="fixed inset-0 z-[200] flex items-center justify-center bg-luxury-50/85 backdrop-blur-md transition-opacity duration-300"
      >
        {/* Top shimmer progress bar */}
        <div className="fixed top-0 inset-x-0 h-1 bg-luxury-200/60 overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-luxury-600 to-transparent animate-loader-progress" />
        </div>

        <LoaderContent message={message} />
      </div>,
      document.body
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`min-h-[45vh] flex items-center justify-center py-16 ${className}`}
    >
      <LoaderContent message={message} />
    </div>
  );
};
