import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { useProducts } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatters';

export const SearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { products } = useProducts();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchTerm('');
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const popularSearches = ['Amber Noir', 'Tote Bag', 'Gift Set', 'Sling Bag', 'Sculptural', 'Rose & Oud'];

  const filteredProducts = searchTerm.trim() === '' ? [] : products.filter(p => {
    const q = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.subCategory && p.subCategory.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.scents && p.scents.some(s => s.toLowerCase().includes(q))) ||
      (p.colors && p.colors.some(c => c.toLowerCase().includes(q)))
    );
  }).slice(0, 6);

  const handleSelectProduct = (productId) => {
    onClose();
    navigate(`/product/${productId}`);
  };

  const handleSearchTagClick = (tag) => {
    setSearchTerm(tag);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-luxury-950/70 backdrop-blur-sm animate-fade-in">
      <div 
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-luxury-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-6 py-5 border-b border-luxury-100">
          <Search size={22} className="text-luxury-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search candles, leather bags, fragrances..."
            className="w-full text-base sm:text-lg bg-transparent text-luxury-900 placeholder:text-luxury-400 focus:outline-none font-sans"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 rounded-full text-luxury-400 hover:text-luxury-700 hover:bg-luxury-100 mr-2"
            >
              <X size={18} />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 rounded-full text-luxury-400 hover:text-luxury-700 hover:bg-luxury-100 shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Quick Suggestions */}
        <div className="p-6 bg-luxury-50/50">
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-luxury-500 mb-3">
            <Sparkles size={13} />
            Popular Searches
          </div>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((tag) => (
              <button
                key={tag}
                onClick={() => handleSearchTagClick(tag)}
                className="text-xs px-3.5 py-1.5 rounded-full bg-white border border-luxury-200 text-luxury-700 hover:border-luxury-500 hover:text-luxury-900 hover:bg-luxury-100 transition-colors shadow-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="max-h-[50vh] overflow-y-auto p-6 space-y-3">
          {searchTerm.trim() !== '' && filteredProducts.length === 0 && (
            <div className="text-center py-8">
              <p className="text-luxury-600 font-serif text-lg">No results found for "{searchTerm}"</p>
              <p className="text-xs text-luxury-400 mt-1">Try searching for keywords like "candles", "tote", "amber" or "leather".</p>
            </div>
          )}

          {filteredProducts.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelectProduct(item.id)}
              className="group flex items-center justify-between p-3 rounded-2xl hover:bg-luxury-50 transition-colors cursor-pointer border border-transparent hover:border-luxury-200"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.images?.[0]}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-xl bg-luxury-100 border border-luxury-200 shrink-0"
                />
                <div>
                  <h4 className="font-serif text-base text-luxury-900 group-hover:text-luxury-600 transition-colors line-clamp-1">
                    {item.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5 text-xs">
                    <span className="text-luxury-500 uppercase tracking-wider text-[10px]">
                      {item.subCategory || item.category}
                    </span>
                    <span className="text-luxury-300">•</span>
                    <span className="font-semibold text-luxury-900">
                      {formatCurrency(item.discountPrice || item.price)}
                    </span>
                  </div>
                </div>
              </div>
              <ArrowRight size={16} className="text-luxury-400 group-hover:text-luxury-900 group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

