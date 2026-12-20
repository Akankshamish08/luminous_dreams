import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { validateCoupon } from '../firebase/couponService';
import { useAuth } from './AuthContext';
import { useGlobalLoader } from './LoadingContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const { startLoading, stopLoading } = useGlobalLoader();
  const storageKey = user ? `luminous_cart_${user.uid}` : 'luminous_cart_guest';

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);

  // Sync to user key or guest key on change
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cartItems));
  }, [cartItems, storageKey]);

  // When user switches or logs in, load user-specific cart if available
  useEffect(() => {
    if (user) {
      const userSaved = localStorage.getItem(`luminous_cart_${user.uid}`);
      if (userSaved) {
        setCartItems(JSON.parse(userSaved));
      }
    }
  }, [user?.uid]);

  const addToCart = (product, quantity = 1, selectedVariant = null, selectedColor = null) => {
    setCartItems(prev => {
      // Find if same item with same variant/color exists
      const existingIndex = prev.findIndex(item => 
        item.id === product.id && 
        item.selectedVariant === selectedVariant && 
        item.selectedColor === selectedColor
      );

      const effectivePrice = product.discountPrice || product.price;

      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        if (product.stock && newQty > product.stock) {
          toast.error(`Only ${product.stock} items in stock.`);
          return prev;
        }
        updated[existingIndex].quantity = newQty;
        toast.success(`Updated quantity for ${product.name}`);
        return updated;
      } else {
        if (product.stock && quantity > product.stock) {
          toast.error(`Only ${product.stock} items in stock.`);
          return prev;
        }
        toast.success(`Added ${product.name} to cart`);
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: effectivePrice,
            originalPrice: product.price,
            image: product.images?.[0] || 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=400&q=80',
            category: product.category,
            stock: product.stock,
            selectedVariant: selectedVariant || product.variants?.[0]?.name || null,
            selectedColor: selectedColor || product.colors?.[0] || null,
            quantity
          }
        ];
      }
    });
  };

  const removeFromCart = (cartItemIndex) => {
    setCartItems(prev => {
      const removed = prev[cartItemIndex];
      const updated = prev.filter((_, idx) => idx !== cartItemIndex);
      if (removed) {
        toast.success(`Removed ${removed.name} from cart`);
      }
      return updated;
    });
  };

  const updateQuantity = (cartItemIndex, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemIndex);
      return;
    }
    setCartItems(prev => {
      const item = prev[cartItemIndex];
      if (item && item.stock && newQuantity > item.stock) {
        toast.error(`Maximum available stock is ${item.stock}`);
        return prev;
      }
      const updated = [...prev];
      updated[cartItemIndex] = { ...updated[cartItemIndex], quantity: newQuantity };
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    localStorage.removeItem(storageKey);
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Free shipping on orders over ₹2500, otherwise ₹199 flat
  const FREE_SHIPPING_THRESHOLD = 2500;
  const standardShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 199;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const discountAmount = appliedCoupon ? appliedCoupon.calculatedDiscount : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + standardShipping);

  const applyCouponCode = async (code) => {
    if (!code.trim()) {
      toast.error('Please enter a coupon code.');
      return;
    }
    setCouponLoading(true);
    startLoading('Applying coupon...');
    try {
      const result = await validateCoupon(code, subtotal);
      setAppliedCoupon(result);
      toast.success(`Coupon "${result.code}" applied! Saved ₹${result.calculatedDiscount}`);
    } catch (err) {
      toast.error(err.message || 'Invalid coupon code');
      setAppliedCoupon(null);
    } finally {
      setCouponLoading(false);
      stopLoading();
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.success('Coupon removed');
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      totalItemsCount,
      subtotal,
      shippingCharges: standardShipping,
      remainingForFreeShipping,
      appliedCoupon,
      discountAmount,
      finalTotal,
      couponLoading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCouponCode,
      removeCoupon
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

