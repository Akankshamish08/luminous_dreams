import React, { useEffect, useRef, useState } from 'react';

const VARIANT_CLASSES = {
  'fade-up': 'reveal-fade-up',
  'fade-down': 'reveal-fade-down',
  'fade-left': 'reveal-fade-left',
  'fade-right': 'reveal-fade-right',
  'zoom-in': 'reveal-zoom-in',
  'fade': 'reveal-fade',
};

export const RevealOnScroll = ({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 800,
  threshold = 0.12,
  className = '',
  as: Component = 'div',
}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES['fade-up'];

  return (
    <Component
      ref={ref}
      className={`reveal-base ${variantClass} ${isVisible ? 'reveal-visible' : ''} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </Component>
  );
};
