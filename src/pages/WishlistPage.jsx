import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import { EmptyState } from '../components/common/EmptyState';

export const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="py-20 min-h-[70vh] flex items-center justify-center bg-luxury-50/50">
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="Save candles and handcrafted leather bags you love to revisit or purchase anytime."
          actionText="Explore Candles"
          actionLink="/candles"
        />
      </div>
    );
  }

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Your Personal Curations
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal">
            Wishlist ({wishlistItems.length})
          </h1>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Wishlist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {wishlistItems.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden border border-luxury-200/80 shadow-sm flex flex-col justify-between"
            >
              <div className="relative aspect-[4/5] bg-luxury-100 overflow-hidden">
                <img
                  src={product.images?.[0] || 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80'}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  aria-label="Remove from wishlist"
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-luxury-500 hover:text-rose-600 transition-colors shadow-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-luxury-500 block mb-1">
                    {product.subCategory || product.category}
                  </span>
                  <Link
                    to={`/product/${product.id}`}
                    className="font-serif text-base text-luxury-900 font-normal hover:text-luxury-600 transition-colors line-clamp-1 block mb-2"
                  >
                    {product.name}
                  </Link>
                  <p className="text-base font-semibold text-luxury-900 mb-4">
                    {formatCurrency(product.discountPrice || product.price)}
                  </p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => moveToCart(product)}
                    className="w-full btn-luxury rounded-xl text-xs py-3 flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={14} />
                    <span>Move to Shopping Bag</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
