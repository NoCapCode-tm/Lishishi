import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { INQUIRY_COPY } from '../data/showroomData';
import { useSectionReveal, useMagnetic } from '../hooks';
import styles from './InquiryCTA.module.css';

export function InquiryCTA({ onOpenInquiry }) {
  const sectionRef = useRef(null);
  const btnRef = useRef(null);

  useSectionReveal(sectionRef);
  useMagnetic(btnRef, 0.22);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={styles.inquiryCta}
      aria-labelledby="inquiry-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.emblemWrap} data-reveal-fade>
          <BrandMark variant="dark" size="md" showWordmark={false} />
        </div>

        <p className={styles.eyebrow} data-reveal-fade>
          {INQUIRY_COPY.eyebrow}
        </p>

        <h2 id="inquiry-heading" className={styles.heading}>
          {INQUIRY_COPY.headingLines.map((line) => (
            <span className="reveal-mask" key={line}>
              <span className="reveal-line" data-reveal-line>
                {line}
              </span>
            </span>
          ))}
        </h2>

        <p className={styles.description} data-reveal-fade>
          {INQUIRY_COPY.description}
        </p>

        <div className={styles.actionsWrap} data-reveal-fade>
          <button
            ref={btnRef}
            type="button"
            className={styles.ctaButton}
            onClick={() => onOpenInquiry('South Korea Market Expansion')}
            data-cursor="CONNECT"
          >
            <span>{INQUIRY_COPY.ctaLabel}</span>
            <ArrowRight size={14} strokeWidth={1.6} />
          </button>

          <p className={styles.subCaption}>{INQUIRY_COPY.subCaption}</p>
        </div>
      </div>
    </section>
  );
}
