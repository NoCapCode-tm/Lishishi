import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered, prefersReducedMotion, gsap, ScrollTrigger } from './gsapEngine';

/**
 * Synchronizes Lenis smooth inertia scrolling with GSAP ScrollTrigger.
 * Falls back cleanly on SSR or reduced-motion user preferences.
 */
export function useLenisScroll() {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return undefined;

    ensureGsapRegistered();

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((targetId) => {
    if (typeof window === 'undefined') return;
    const selector = targetId.startsWith('#') ? targetId : `#${targetId}`;
    const el = document.querySelector(selector);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: 0,
        duration: 1.35,
      });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  const setScrollPaused = useCallback((paused) => {
    if (!lenisRef.current) return;
    if (paused) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  return { lenisRef, scrollToTarget, setScrollPaused };
}
