import { useEffect } from 'react';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from './gsapEngine';

/**
 * Runs scroll-triggered editorial reveals within a section ref:
 * - `[data-reveal-line]`: masked upward slide (`yPercent: 105 -> 0`)
 * - `[data-reveal-fade]`: subtle upward settle (`y: 26 -> 0`)
 * - `[data-reveal-curtain]`: image curtain wipe + subtle inner zoom-out
 * - `[data-reveal-rule]`: architectural hairline expansion (`scaleX: 0 -> 1`)
 */
export function useSectionReveal(containerRef, { immediate = false, triggerStart = 'top 84%' } = {}) {
  useEffect(() => {
    const scope = containerRef.current;
    if (!scope || typeof window === 'undefined' || prefersReducedMotion()) return undefined;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const lines = scope.querySelectorAll('[data-reveal-line]');
      const fades = scope.querySelectorAll('[data-reveal-fade]');
      const rules = scope.querySelectorAll('[data-reveal-rule]');
      const curtains = scope.querySelectorAll('[data-reveal-curtain]');

      const scrollCfg = immediate
        ? {}
        : {
            scrollTrigger: {
              trigger: scope,
              start: triggerStart,
              once: true,
            },
          };

      if (lines.length) {
        gsap.from(lines, {
          yPercent: 108,
          opacity: 0,
          duration: 1.15,
          stagger: 0.09,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          ...scrollCfg,
        });
      }

      if (fades.length) {
        gsap.from(fades, {
          y: 28,
          opacity: 0,
          duration: 0.95,
          stagger: 0.08,
          delay: immediate ? 0.18 : 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          ...scrollCfg,
        });
      }

      if (rules.length) {
        gsap.from(rules, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.05,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'transform',
          ...scrollCfg,
        });
      }

      curtains.forEach((frame, idx) => {
        const media = frame.querySelector('img');
        const tl = gsap.timeline(
          immediate
            ? { delay: idx * 0.08 }
            : {
                scrollTrigger: {
                  trigger: frame,
                  start: 'top 86%',
                  once: true,
                },
              }
        );

        tl.from(frame, {
          clipPath: 'inset(10% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'clipPath',
        });

        if (media) {
          tl.from(
            media,
            {
              scale: 1.1,
              duration: 1.35,
              ease: 'power2.out',
              clearProps: 'transform',
            },
            0
          );
        }
      });
    }, scope);

    return () => ctx.revert();
  }, [containerRef, immediate, triggerStart]);
}
