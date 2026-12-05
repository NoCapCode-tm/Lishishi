import { useEffect } from 'react';

/**
 * Locks scroll and listens for Escape key when overlays/modals are active.
 */
export function useBodyScrollLock(isLocked, onEscape, setLenisPaused) {
  useEffect(() => {
    if (typeof window === 'undefined' || !isLocked) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (setLenisPaused) setLenisPaused(true);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && onEscape) {
        onEscape();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (setLenisPaused) setLenisPaused(false);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLocked, onEscape, setLenisPaused]);
}
