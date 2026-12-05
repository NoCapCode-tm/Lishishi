import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import showroomInterior from '../assets/images/showroom-interior.jpg';
import { OVERVIEW_COPY } from '../data/showroomData';
import { useSectionReveal, useParallax, useMagnetic } from '../hooks';
import styles from './Gateway.module.css';

export function Gateway({ onExploreCapabilities }) {
  const sectionRef = useRef(null);
  const imageParallaxRef = useRef(null);
  const ctaRef = useRef(null);

  useSectionReveal(sectionRef);
  useParallax(imageParallaxRef, { yPercent: -8 });
  useMagnetic(ctaRef, 0.18);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className={styles.gateway}
      aria-labelledby="gateway-heading"
    >
      <div className={`container ${styles.grid}`}>
        <figure className={styles.mediaColumn}>
          <div className={styles.imageFrame} data-reveal-curtain>
            <img
              ref={imageParallaxRef}
              src={showroomInterior}
              alt="Lishishi Showroom architectural interior in Seoul featuring polished concrete floors and curated contemporary luxury collections"
              width="1200"
              height="896"
              loading="lazy"
              decoding="async"
              className={styles.image}
            />
          </div>
          <figcaption className={styles.caption} data-reveal-fade>
            {OVERVIEW_COPY.caption}
          </figcaption>
        </figure>

        <div className={styles.copyColumn}>
          <p className={styles.eyebrow} data-reveal-fade>
            {OVERVIEW_COPY.eyebrow}
          </p>

          <h2 id="gateway-heading" className={styles.heading}>
            {OVERVIEW_COPY.headingLines.map((line) => (
              <span className="reveal-mask" key={line}>
                <span className="reveal-line" data-reveal-line>
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p className={styles.lead} data-reveal-fade>
            {OVERVIEW_COPY.lead}
          </p>

          <p className={styles.body} data-reveal-fade>
            {OVERVIEW_COPY.body}
          </p>

          <div className={styles.ctaWrap} data-reveal-fade>
            <button
              ref={ctaRef}
              type="button"
              className={styles.linkCta}
              onClick={() => onExploreCapabilities('capabilities')}
              data-cursor="EXPLORE"
            >
              <span>{OVERVIEW_COPY.ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.5} className={styles.arrow} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
