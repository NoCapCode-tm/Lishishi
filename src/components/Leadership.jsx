import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import leadershipPortrait from '../assets/images/leadership-portrait.png';
import { LEADERSHIP_COPY } from '../data/showroomData';
import { useSectionReveal, useParallax, useMagnetic } from '../hooks';
import styles from './Leadership.module.css';

export function Leadership() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);
  const linkRef = useRef(null);

  useSectionReveal(sectionRef);
  useParallax(portraitRef, { yPercent: -6 });
  useMagnetic(linkRef, 0.16);

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className={styles.leadership}
      aria-labelledby="leadership-heading"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.headingCol}>
          <p className={styles.eyebrow} data-reveal-fade>
            {LEADERSHIP_COPY.eyebrow}
          </p>

          <h2 id="leadership-heading" className={styles.heading}>
            {LEADERSHIP_COPY.headingLines.map((line) => (
              <span className="reveal-mask" key={line}>
                <span className="reveal-line" data-reveal-line>
                  {line}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <figure className={styles.portraitCol}>
          <div className={styles.portraitFrame} data-reveal-curtain>
            <img
              ref={portraitRef}
              src={leadershipPortrait}
              alt={LEADERSHIP_COPY.alt}
              width={LEADERSHIP_COPY.width}
              height={LEADERSHIP_COPY.height}
              loading="lazy"
              decoding="async"
              className={styles.portrait}
            />
          </div>
          <figcaption className={styles.caption} data-reveal-fade>
            {LEADERSHIP_COPY.caption}
          </figcaption>
        </figure>

        <div className={styles.bioCol}>
          <p className={styles.bio} data-reveal-fade>
            {LEADERSHIP_COPY.bio}
          </p>

          <blockquote className={styles.quote} data-reveal-fade>
            {LEADERSHIP_COPY.quote}
          </blockquote>

          <div className={styles.ctaWrap} data-reveal-fade>
            <a
              ref={linkRef}
              href={LEADERSHIP_COPY.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinLink}
              data-cursor="LINKEDIN"
            >
              <span>{LEADERSHIP_COPY.ctaLabel}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} className={styles.arrow} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
