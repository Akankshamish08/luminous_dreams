import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { RatingStars } from './RatingStars';
import { formatCurrency, calculateDiscount } from '../../utils/formatters';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';

export const ProductCard = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const discountPercent = calculateDiscount(product.price, product.discountPrice);
  const isWishlisted = isInWishlist(product.id);

  const FALLBACK_CANDLE = 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80';
  const FALLBACK_BAG = 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80';
  const defaultFallback = product.category === 'handbags' ? FALLBACK_BAG : FALLBACK_CANDLE;

  const primaryImage = product.images?.[0] || defaultFallback;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div 
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-luxury-100 hover:border-luxury-300 transition-all duration-500 hover:shadow-luxury-lg"
    >
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="relative block aspect-[4/5] overflow-hidden bg-luxury-100">
        <img
          src={primaryImage}
          alt={product.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultFallback;
          }}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 max-w-[75%] pointer-events-none">
          {product.isNewArrival && (
            <span className="bg-luxury-950/90 backdrop-blur-xs text-luxury-50 text-[10px] font-semibold tracking-widest uppercase px-2.5 py-0.5 rounded-full shadow-sm">
              New
            </span>
          )}
          {product.isBestSeller && !product.isNewArrival && (
            <span className="bg-champagne/95 backdrop-blur-xs text-luxury-950 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full shadow-sm">
              Best Seller
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-luxury-600/90 backdrop-blur-xs text-white text-[10px] font-medium tracking-wider px-2 py-0.5 rounded-full shadow-sm">
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label="Save to wishlist"
          className={`absolute top-3 right-3 p-2.5 rounded-full transition-all duration-300 z-10 shadow-sm ${
            isWishlisted
              ? 'bg-rose-50 text-rose-600 scale-110'
              : 'bg-white/90 text-luxury-700 hover:bg-white hover:text-rose-600'
          }`}
        >
          <Heart size={17} className={isWishlisted ? 'fill-rose-500' : ''} />
        </button>

        {/* Quick View / Add overlay bar on hover (desktop) */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hidden sm:flex gap-2 z-10">
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 bg-luxury-900/95 backdrop-blur-sm text-luxury-50 hover:bg-luxury-800 text-xs tracking-wider uppercase font-medium py-3 px-4 rounded-xl shadow-md transition-colors"
          >
            <ShoppingBag size={14} />
            Add to Bag
          </button>
        </div>
      </Link>

      {/* Content Details */}
      <div className="flex flex-col flex-grow p-4 sm:p-5">
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-1.5 text-xs">
          <span className="text-luxury-500 font-medium tracking-wider uppercase text-[11px]">
            {product.subCategory || product.category}
          </span>
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} size={13} />
        </div>

        {/* Product Title */}
        <Link to={`/product/${product.id}`} className="block mb-2 group/title">
          <h3 className="font-serif text-base sm:text-lg text-luxury-900 font-normal leading-snug line-clamp-1 group-hover/title:text-luxury-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price & Mobile Add */}
        <div className="mt-auto pt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base sm:text-lg font-semibold text-luxury-900">
              {formatCurrency(product.discountPrice || product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-luxury-400 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          {/* Mobile direct Add button */}
          <button
            onClick={handleAddToCart}
            className="sm:hidden p-2 rounded-lg bg-luxury-900 text-luxury-50 hover:bg-luxury-800 transition-colors"
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

