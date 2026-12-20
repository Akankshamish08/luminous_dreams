import React from 'react';

export const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-luxury-100 p-4 animate-pulse">
      <div className="aspect-[4/5] bg-luxury-100 rounded-xl mb-4 w-full" />
      <div className="h-3 bg-luxury-100 rounded w-1/3 mb-2" />
      <div className="h-5 bg-luxury-100 rounded w-3/4 mb-3" />
      <div className="flex justify-between items-center pt-2">
        <div className="h-5 bg-luxury-100 rounded w-1/4" />
        <div className="h-8 bg-luxury-100 rounded-lg w-8" />
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};

