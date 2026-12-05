import { useEffect } from 'react';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from './gsapEngine';

/**
 * Luxury magnetic pull interaction for fine-pointer desktop controls.
 */
export function useMagnetic(buttonRef, strength = 0.24) {
  useEffect(() => {
    const el = buttonRef.current;
    if (
      !el ||
      typeof window === 'undefined' ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }

    ensureGsapRegistered();

    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleLeave);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [buttonRef, strength]);
}
