import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import { useCart } from './CartContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const storageKey = user ? `luminous_wishlist_${user.uid}` : 'luminous_wishlist_guest';

  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(wishlistItems));
  }, [wishlistItems, storageKey]);

  useEffect(() => {
    if (user) {
      const userSaved = localStorage.getItem(`luminous_wishlist_${user.uid}`);
      if (userSaved) {
        setWishlistItems(JSON.parse(userSaved));
      }
    }
  }, [user?.uid]);

  const toggleWishlist = (product) => {
    const exists = wishlistItems.some(item => item.id === product.id);
    if (exists) {
      setWishlistItems(prev => prev.filter(item => item.id !== product.id));
      toast.success(`Removed ${product.name} from Wishlist`);
    } else {
      setWishlistItems(prev => [product, ...prev]);
      toast.success(`Saved ${product.name} to Wishlist`);
    }
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some(item => item.id === productId);
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
    toast.success('Item removed from Wishlist');
  };

  const moveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    toast.success('Moved to Shopping Bag');
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      wishlistCount: wishlistItems.length,
      toggleWishlist,
      isInWishlist,
      removeFromWishlist,
      moveToCart
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

