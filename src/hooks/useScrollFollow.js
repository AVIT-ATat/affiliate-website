import { useEffect, useRef } from 'react';
import { useMotionValue, useAnimationFrame } from 'framer-motion';

/**
 * useScrollFollow - Returns a motion value that lags behind the scroll position for inertia-like effects.
 * @param {number} factor - How much the motion value lags behind scroll (0.1 = subtle, 0.3 = strong)
 * @returns {MotionValue}
 */
export function useScrollFollow(factor = 0.13) {
  const y = useMotionValue(0);
  const lastScroll = useRef(typeof window !== 'undefined' ? window.scrollY : 0);

  useAnimationFrame(() => {
    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    const prev = y.get();
    const next = prev + (scrollY - prev) * factor;
    y.set(next);
    lastScroll.current = scrollY;
  });

  useEffect(() => {
    // On mount, sync to current scroll
    y.set(typeof window !== 'undefined' ? window.scrollY : 0);
    // No cleanup needed
  }, [y]);

  return y;
}
