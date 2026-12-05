import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/showroomData';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from '../hooks';
import styles from './InquiryModal.module.css';

export function InquiryModal({ isOpen, initialTopic, onClose }) {
  const dialogRef = useRef(null);
  const [formState, setFormState] = useState({
    brandName: '',
    contactName: '',
    email: '',
    category: 'Brand Representation',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setFormState((prev) => ({
        ...prev,
        category: initialTopic,
      }));
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen || !dialogRef.current || typeof window === 'undefined' || prefersReducedMotion()) {
      return undefined;
    }
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(dialogRef.current, {
        y: 32,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
      });
    }, dialogRef);

    return () => ctx.revert();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div ref={dialogRef} className={styles.dialog} data-lenis-prevent>
        <div className={styles.topRow}>
          <BrandMark variant="dark" size="sm" />
          <button
            type="button"
            className={styles.closeBtn}
            onClick={resetAndClose}
            aria-label="Close inquiry modal"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {submitted ? (
          <div className={styles.successBox}>
            <CheckCircle2 size={32} strokeWidth={1.3} />
            <h3 id="inquiry-modal-title" className={styles.heading}>
              Dialogue Registered
            </h3>
            <p className={styles.lead}>
              Thank you, {formState.contactName || 'Partner'}. Our Seoul showroom desk has
              logged your request regarding <strong>{formState.brandName || formState.category}</strong>.
            </p>
            <p className={styles.directHint}>
              For immediate wholesale or seasonal showroom appointments, contact us directly at{' '}
              <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a> or connect on{' '}
              <a
                href={SITE_CONFIG.socialLinks.companyLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              .
            </p>
            <button type="button" className={styles.submitBtn} onClick={resetAndClose}>
              <span>RETURN TO SHOWROOM</span>
            </button>
          </div>
        ) : (
          <>
            <p className={styles.eyebrow}>PRIVATE SHOWROOM DESK · SEOUL</p>
            <h3 id="inquiry-modal-title" className={styles.heading}>
              Initiate a Partnership
            </h3>
            <p className={styles.lead}>
              Share your label’s collections, target seasons, and South Korean market goals.
            </p>

            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span>BRAND / MAISON NAME *</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maison Viure"
                    value={formState.brandName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, brandName: e.target.value }))
                    }
                  />
                </label>

                <label className={styles.field}>
                  <span>YOUR NAME *</span>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formState.contactName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, contactName: e.target.value }))
                    }
                  />
                </label>
              </div>

              <div className={styles.row}>
                <label className={styles.field}>
                  <span>WORK EMAIL *</span>
                  <input
                    type="email"
                    required
                    placeholder="director@maison.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </label>

                <label className={styles.field}>
                  <span>INQUIRY FOCUS</span>
                  <select
                    value={formState.category}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, category: e.target.value }))
                    }
                  >
                    <option value="Brand Representation">Brand Representation</option>
                    <option value="Distribution & Wholesale">Distribution &amp; Wholesale</option>
                    <option value="Market Expansion">Market Expansion</option>
                    <option value="South Korea Market Expansion">
                      South Korea Market Expansion
                    </option>
                    <option value="Private Showroom Appointment">
                      Private Showroom Appointment
                    </option>
                  </select>
                </label>
              </div>

              <label className={styles.field}>
                <span>COLLECTION OVERVIEW &amp; GOALS</span>
                <textarea
                  rows={3}
                  placeholder="Share product category, price positioning, and desired Korean retail channels..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
              </label>

              <button type="submit" className={styles.submitBtn}>
                <span>SUBMIT SHOWROOM INQUIRY</span>
                <ArrowRight size={14} strokeWidth={1.6} />
              </button>
            </form>

            <div className={styles.directStrip}>
              <a href={SITE_CONFIG.phoneHref} className={styles.phoneAnchor}>
                <Phone size={13} strokeWidth={1.5} />
                <span>Direct Seoul Desk: {SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                @lishishishowroom ↗
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
