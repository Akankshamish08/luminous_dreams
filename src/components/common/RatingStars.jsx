import React from 'react';
import { Star } from 'lucide-react';

export const RatingStars = ({ rating = 5, reviewCount, size = 16, showNumber = true }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-luxury-500">
        {stars.map((starIndex) => {
          const isFilled = rating >= starIndex;
          const isHalf = !isFilled && rating >= starIndex - 0.5;

          return (
            <Star
              key={starIndex}
              size={size}
              className={`transition-colors duration-150 ${
                isFilled
                  ? 'fill-luxury-500 text-luxury-500'
                  : isHalf
                  ? 'fill-luxury-300 text-luxury-500'
                  : 'text-luxury-200'
              }`}
            />
          );
        })}
      </div>
      {showNumber && (
        <span className="text-xs font-medium text-luxury-700 ml-0.5">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-xs text-luxury-400">
          ({reviewCount})
        </span>
      )}
    </div>
  );
};

