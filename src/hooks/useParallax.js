import { useEffect } from 'react';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from './gsapEngine';

/**
 * Applies scrubbed vertical parallax depth inside a desktop matchMedia breakpoint
 * (`min-width: 1024px`) while preserving smooth native performance on mobile.
 */
export function useParallax(targetRef, { yPercent = -10, start = 'top bottom', end = 'bottom top', minWidth = 1024 } = {}) {
  useEffect(() => {
    const el = targetRef.current;
    if (!el || typeof window === 'undefined' || prefersReducedMotion()) return undefined;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(`(min-width: ${minWidth}px)`, () => {
      gsap.fromTo(
        el,
        { yPercent: yPercent * -0.5 },
        {
          yPercent: yPercent * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start,
            end,
            scrub: 1.1,
          },
        }
      );
    });

    return () => mm.revert();
  }, [targetRef, yPercent, start, end, minWidth]);
}
