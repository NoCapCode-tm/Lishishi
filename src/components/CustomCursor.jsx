import React, { useEffect, useRef, useState } from 'react';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from '../hooks';
import styles from './CustomCursor.module.css';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }

    setEnabled(true);
    return undefined;
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return undefined;

    ensureGsapRegistered();
    const cursorEl = cursorRef.current;

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.32, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMove = (event) => {
      xTo(event.clientX);
      yTo(event.clientY);
      if (!active) setActive(true);
    };

    const onOver = (event) => {
      const target = event.target?.closest?.('[data-cursor]');
      if (target) {
        setLabel(target.getAttribute('data-cursor') || '');
      }
    };

    const onOut = (event) => {
      const target = event.target?.closest?.('[data-cursor]');
      if (target && !target.contains(event.relatedTarget)) {
        setLabel('');
      }
    };

    const onLeaveWindow = () => setActive(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, true);
    document.addEventListener('pointerout', onOut, true);
    document.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver, true);
      document.removeEventListener('pointerout', onOut, true);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, [enabled, active]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`${styles.cursor} ${active ? styles.visible : ''} ${
        label ? styles.expanded : ''
      }`}
    >
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
