import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShoppingBag, 
  Tag, 
  Truck, 
  ShieldCheck, 
  X,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';
import { EmptyState } from '../components/common/EmptyState';

export const CartPage = () => {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    shippingCharges, 
    remainingForFreeShipping,
    appliedCoupon, 
    discountAmount, 
    finalTotal, 
    applyCouponCode, 
    removeCoupon,
    couponLoading
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput) {
      applyCouponCode(couponInput);
      setCouponInput('');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="py-20 min-h-[70vh] flex items-center justify-center bg-luxury-50/50">
        <EmptyState
          icon={ShoppingBag}
          title="Your Shopping Bag is Empty"
          description="Your bag awaits its first treasure. Explore our scented candles and artisanal handbags."
          actionText="Discover Collections"
          actionLink="/candles"
        />
      </div>
    );
  }

  return (
    <div className="bg-luxury-50/50 min-h-screen py-10 sm:py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Your Selected Treasures
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-luxury-950 font-normal">
            Shopping Bag
          </h1>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4" />
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="max-w-3xl mx-auto mb-8 bg-white p-4 rounded-2xl border border-luxury-200 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-medium text-luxury-800 mb-2">
            <Truck size={16} className="text-luxury-600" />
            {remainingForFreeShipping > 0 ? (
              <span>
                Add <strong className="text-luxury-950">{formatCurrency(remainingForFreeShipping)}</strong> more to unlock <strong>Complimentary Express Delivery</strong>
              </span>
            ) : (
              <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
                <Sparkles size={14} /> Congratulations! You have unlocked Complimentary Express Delivery
              </span>
            )}
          </div>
          <div className="w-full bg-luxury-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-luxury-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (subtotal / 2500) * 100)}%` }}
            />
          </div>
        </div>

        {/* Main Grid: Cart Items & Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-luxury-200">
              <div className="divide-y divide-luxury-100">
                {cartItems.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    
                    {/* Image & Basic Details */}
                    <div className="flex items-center gap-4">
                      <Link to={`/product/${item.id}`} className="shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-24 object-cover rounded-xl bg-luxury-100 border border-luxury-200"
                        />
                      </Link>
                      <div>
                        <Link to={`/product/${item.id}`} className="font-serif text-base sm:text-lg text-luxury-900 font-medium hover:text-luxury-600 transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <div className="text-xs text-luxury-500 mt-1 space-y-0.5">
                          {item.selectedVariant && <p>Option: {item.selectedVariant}</p>}
                          {item.selectedColor && <p>Color: {item.selectedColor}</p>}
                          <p className="font-semibold text-luxury-900 pt-1">
                            {formatCurrency(item.price)} each
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Quantity Controls & Line Total */}
                    <div className="flex items-center justify-between w-full sm:w-auto sm:gap-8 pt-2 sm:pt-0">
                      
                      {/* Qty Box */}
                      <div className="flex items-center border border-luxury-300 rounded-xl bg-luxury-50 overflow-hidden">
                        <button
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                          className="p-2 text-luxury-700 hover:bg-luxury-200 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-luxury-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                          className="p-2 text-luxury-700 hover:bg-luxury-200 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      {/* Line Total */}
                      <div className="text-right">
                        <p className="font-semibold text-sm sm:text-base text-luxury-950">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(index)}
                        className="p-2 text-luxury-400 hover:text-rose-600 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>

                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Link
                to="/candles"
                className="text-xs font-medium uppercase tracking-wider text-luxury-700 hover:text-luxury-950 flex items-center gap-1.5"
              >
                <span>← Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Order Summary Column */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-luxury-200 sticky top-28 space-y-6">
              
              <h3 className="font-serif text-2xl text-luxury-950 font-normal pb-4 border-b border-luxury-100">
                Order Summary
              </h3>

              {/* Cost Breakdown */}
              <div className="space-y-3 text-xs text-luxury-700 font-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-luxury-900">{formatCurrency(subtotal)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span>Estimated Shipping</span>
                  <span className="font-medium text-luxury-900">
                    {shippingCharges === 0 ? (
                      <span className="text-emerald-600 font-semibold uppercase text-[10px] tracking-wider">Free</span>
                    ) : (
                      formatCurrency(shippingCharges)
                    )}
                  </span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between items-center text-emerald-700 font-medium bg-emerald-50 p-2 rounded-lg">
                    <span className="flex items-center gap-1">
                      <Tag size={12} />
                      Coupon ({appliedCoupon.code})
                    </span>
                    <div className="flex items-center gap-1">
                      <span>-{formatCurrency(discountAmount)}</span>
                      <button onClick={removeCoupon} className="p-0.5 hover:text-rose-600">
                        <X size={12} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-luxury-100 flex justify-between items-baseline text-base font-semibold text-luxury-950">
                  <span className="font-serif text-lg">Total Amount</span>
                  <span className="text-xl font-serif text-luxury-900">{formatCurrency(finalTotal)}</span>
                </div>
              </div>

              {/* Coupon Code Input */}
              <div className="pt-2">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Coupon (e.g. LUMINOUS10)"
                    className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-luxury-300 uppercase placeholder:normal-case font-mono focus:outline-none focus:border-luxury-600"
                  />
                  <button
                    type="submit"
                    disabled={couponLoading || !couponInput.trim()}
                    className="btn-luxury rounded-xl text-xs py-2.5 px-4 disabled:opacity-40"
                  >
                    Apply
                  </button>
                </form>
                <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-luxury-500">
                  <span>Try: </span>
                  <button onClick={() => applyCouponCode('LUMINOUS10')} className="underline hover:text-luxury-800">LUMINOUS10 (10% off)</button>
                  <span>•</span>
                  <button onClick={() => applyCouponCode('WELCOME500')} className="underline hover:text-luxury-800">WELCOME500 (₹500 off)</button>
                </div>
              </div>

              {/* Checkout Button */}
              <div>
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full btn-luxury rounded-xl py-4 flex items-center justify-center gap-2 shadow-md hover:shadow-luxury group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-luxury-100 text-center space-y-1">
                <div className="flex items-center justify-center gap-1.5 text-xs text-luxury-600">
                  <ShieldCheck size={14} className="text-luxury-500" />
                  <span>Guaranteed Safe & Secure Checkout</span>
                </div>
                <p className="text-[10px] text-luxury-400">All prices include applicable GST and duties</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
