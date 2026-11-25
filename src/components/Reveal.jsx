import React, { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
    return !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (isVisible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);

    // Safety fallback so content never stays hidden if observer doesn't fire
    const fallbackTimer = setTimeout(() => setIsVisible(true), 1200);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, [isVisible]);

  const hiddenTransforms = {
    'fade-up': 'opacity-0 translate-y-5',
    'scale-in': 'opacity-0 scale-[0.97]',
    'slide-left': 'opacity-0 -translate-x-5',
    'slide-right': 'opacity-0 translate-x-5',
  };

  const stateClass = isVisible
    ? 'opacity-100 translate-y-0 translate-x-0 scale-100'
    : hiddenTransforms[variant] || hiddenTransforms['fade-up'];

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-all duration-600 ease-out will-change-[opacity,transform] ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}
