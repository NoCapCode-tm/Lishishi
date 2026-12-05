import React, { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from '../hooks';
import styles from './DetailModal.module.css';

export function DetailModal({ item, onClose, onInquire }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (!item || !cardRef.current || typeof window === 'undefined' || prefersReducedMotion()) {
      return undefined;
    }
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        y: 36,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
      });
    }, cardRef);

    return () => ctx.revert();
  }, [item]);

  if (!item) return null;

  const isMaison = Boolean(item.name);
  const title = isMaison ? item.name : item.title;
  const eyebrow = isMaison ? `${item.origin} · ${item.category}` : `${item.index} · ${item.tag}`;
  const description = isMaison ? item.story : item.details;
  const bullets = isMaison ? item.placement : item.highlights;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={cardRef} className={styles.modalCard} data-lenis-prevent>
        <div className={styles.modalHeader}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close dossier"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <h3 id="detail-modal-title" className={styles.title}>
          {title}
        </h3>

        <p className={styles.body}>{description}</p>

        {bullets?.length > 0 && (
          <div className={styles.listSection}>
            <p className={styles.listLabel}>
              {isMaison ? 'KOREAN MARKET PLACEMENT' : 'STRATEGIC DELIVERABLES'}
            </p>
            <ul className={styles.list}>
              {bullets.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primaryBtn}
            onClick={() => {
              onClose();
              onInquire(title);
            }}
          >
            <span>REQUEST APPOINTMENT FOR {title.toUpperCase()}</span>
            <ArrowRight size={14} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );
}
