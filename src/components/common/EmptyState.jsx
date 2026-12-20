import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, Heart, Search } from 'lucide-react';

export const EmptyState = ({
  icon: Icon = Sparkles,
  title = "Nothing to display",
  description = "Explore our latest collections to find your next treasure.",
  actionText = "Explore Collection",
  actionLink = "/candles",
  onAction
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-white/60 rounded-3xl border border-luxury-100 max-w-lg mx-auto">
      <div className="w-16 h-16 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mb-5">
        <Icon size={28} />
      </div>
      <h3 className="font-serif text-2xl text-luxury-900 font-normal mb-2">
        {title}
      </h3>
      <p className="text-sm text-luxury-500 font-light max-w-sm mb-6">
        {description}
      </p>
      {actionText && (
        onAction ? (
          <button onClick={onAction} className="btn-luxury rounded-xl cursor-pointer">
            {actionText}
          </button>
        ) : actionLink ? (
          <Link to={actionLink} className="btn-luxury rounded-xl">
            {actionText}
          </Link>
        ) : null
      )}
    </div>
  );
};

