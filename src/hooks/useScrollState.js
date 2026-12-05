import { useState, useEffect } from 'react';

/**
 * Tracks page scroll progress (0..1), header elevation state, and active section landmark.
 */
export function useScrollState(sectionIds = []) {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    isElevated: false,
    activeSection: sectionIds[0] || 'hero',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      const isElevated = scrollTop > 40;

      setScrollState((prev) => {
        if (Math.abs(prev.progress - progress) < 0.002 && prev.isElevated === isElevated) {
          return prev;
        }
        return { ...prev, progress, isElevated };
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();

    let observer;
    if (sectionIds.length && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (visible?.target?.id) {
            setScrollState((prev) =>
              prev.activeSection === visible.target.id
                ? prev
                : { ...prev, activeSection: visible.target.id }
            );
          }
        },
        { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.65] }
      );

      sectionIds.forEach((id) => {
        const node = document.getElementById(id);
        if (node) observer.observe(node);
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, [sectionIds]);

  return scrollState;
}
