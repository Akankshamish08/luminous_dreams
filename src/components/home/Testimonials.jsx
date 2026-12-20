import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import { RatingStars } from '../common/RatingStars';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { fetchAllReviews } from '../../firebase/reviewService';
import { useProducts } from '../../context/ProductContext';

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'LD';

const formatReviewDate = (dateStr) => {
  if (!dateStr) return '';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const formatFallbackProductName = (productId = '') =>
  productId
    .replace(/^(candle|bag|catalog-\d+)-/i, '')
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const Testimonials = () => {
  const { products } = useProducts();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadReviews = async () => {
      try {
        const data = await fetchAllReviews();
        if (!active) return;
        const sorted = [...data].sort((a, b) => {
          const da = a.date ? new Date(a.date).getTime() : 0;
          const db = b.date ? new Date(b.date).getTime() : 0;
          return db - da;
        });
        setReviews(sorted);
      } catch (err) {
        console.error('Failed to load reviews:', err);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadReviews();
    return () => {
      active = false;
    };
  }, []);

  const productMap = useMemo(() => {
    const map = new Map();
    for (const p of products) {
      map.set(p.id, p);
    }
    return map;
  }, [products]);

  const visibleReviews = reviews.slice(0, 6);

  if (!loading && visibleReviews.length === 0) {
    return null;
  }

  return (
    <section className="py-20 sm:py-28 bg-white border-t border-luxury-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-luxury-500 block mb-2">
            Words of Appreciation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxury-950 font-normal">
            Voices of Elegance
          </h2>
          <div className="w-12 h-0.5 bg-luxury-400 mx-auto mt-4 gold-rule" />
        </RevealOnScroll>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-luxury-50/70 border border-luxury-100 animate-pulse space-y-4"
              >
                <div className="w-8 h-8 rounded bg-luxury-200/70" />
                <div className="w-24 h-4 rounded bg-luxury-200/70" />
                <div className="space-y-2">
                  <div className="h-3.5 rounded bg-luxury-200/60 w-full" />
                  <div className="h-3.5 rounded bg-luxury-200/60 w-5/6" />
                  <div className="h-3.5 rounded bg-luxury-200/60 w-2/3" />
                </div>
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-luxury-200/60">
                  <div className="w-11 h-11 rounded-full bg-luxury-200/70" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 rounded bg-luxury-200/70 w-1/2" />
                    <div className="h-2.5 rounded bg-luxury-200/60 w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Testimonials Grid from Firestore */
          <div
            className={`grid grid-cols-1 gap-8 ${
              visibleReviews.length === 1
                ? 'md:grid-cols-1 max-w-lg mx-auto'
                : visibleReviews.length === 2
                ? 'md:grid-cols-2 max-w-4xl mx-auto'
                : 'md:grid-cols-3'
            }`}
          >
            {visibleReviews.map((rev, index) => {
              const matchedProduct = rev.productId ? productMap.get(rev.productId) : null;
              const productLabel =
                matchedProduct?.name ||
                (rev.productId ? formatFallbackProductName(rev.productId) : '');
              const formattedDate = formatReviewDate(rev.date);

              return (
                <RevealOnScroll
                  key={rev.id}
                  delay={index * 120}
                  className="h-full"
                >
                  <div className="relative p-8 rounded-3xl bg-luxury-50/70 border border-luxury-100 h-full flex flex-col justify-between hover:shadow-luxury hover:-translate-y-1.5 transition-all duration-300 group">
                    <Quote
                      size={32}
                      className="text-luxury-300 mb-4 opacity-50 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-80"
                    />

                    <div className="space-y-3">
                      <RatingStars
                        rating={Number(rev.rating) || 5}
                        size={15}
                        showNumber={false}
                      />
                      {rev.title && (
                        <h3 className="font-serif text-lg text-luxury-950 font-semibold leading-snug">
                          {rev.title}
                        </h3>
                      )}
                      <p className="text-sm text-luxury-700 font-light leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                      {productLabel && (
                        <p className="text-[11px] font-medium text-luxury-500 uppercase tracking-wider pt-1">
                          Purchased:{' '}
                          {matchedProduct ? (
                            <Link
                              to={`/product/${matchedProduct.id}`}
                              className="underline underline-offset-2 hover:text-luxury-900 transition-colors"
                            >
                              {productLabel}
                            </Link>
                          ) : (
                            <span>{productLabel}</span>
                          )}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 pt-6 mt-6 border-t border-luxury-200/60">
                      <div className="w-11 h-11 rounded-full bg-luxury-900 text-luxury-50 border border-luxury-300 flex items-center justify-center font-serif text-sm font-semibold shrink-0 transition-transform duration-500 group-hover:scale-105">
                        {getInitials(rev.userName)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-serif text-base text-luxury-900 font-semibold truncate">
                          {rev.userName || 'Verified Customer'}
                        </h4>
                        <p className="text-xs text-luxury-400 font-light">
                          Verified Review{formattedDate ? ` · ${formattedDate}` : ''}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
