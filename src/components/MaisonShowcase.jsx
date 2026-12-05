import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import maisonViureImg from '../assets/images/maison-viure.jpg';
import wholesaleImg from '../assets/images/service-wholesale.jpg';
import interiorImg from '../assets/images/showroom-interior.jpg';
import { PORTFOLIO_MAISONS } from '../data/showroomData';
import {
  ensureGsapRegistered,
  prefersReducedMotion,
  gsap,
  useSectionReveal,
  useParallax,
  useMagnetic,
} from '../hooks';
import styles from './MaisonShowcase.module.css';

const SHOWCASE_IMAGES = {
  maisonViure: maisonViureImg,
  wholesale: wholesaleImg,
  interior: interiorImg,
};

export function MaisonShowcase({ onInspectMaison }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const textGroupRef = useRef(null);
  const dossierBtnRef = useRef(null);

  useSectionReveal(sectionRef);
  useParallax(bgRef, { yPercent: -10 });
  useMagnetic(dossierBtnRef, 0.18);

  const current = PORTFOLIO_MAISONS[activeIndex];

  useEffect(() => {
    if (!textGroupRef.current || typeof window === 'undefined' || prefersReducedMotion()) return;
    ensureGsapRegistered();

    gsap.fromTo(
      textGroupRef.current,
      { y: 18, opacity: 0.25 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeIndex]);

  const handleCycle = (direction) => {
    setActiveIndex((prev) => {
      const len = PORTFOLIO_MAISONS.length;
      return (prev + direction + len) % len;
    });
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className={styles.showcase}
      aria-labelledby="showcase-heading"
    >
      <div className={styles.mediaLayer}>
        <img
          ref={bgRef}
          src={SHOWCASE_IMAGES[current.imageKey]}
          alt={current.alt}
          width="1376"
          height="768"
          loading="lazy"
          decoding="async"
          className={styles.backdropImage}
        />
        <div className={styles.gradientOverlay} aria-hidden="true" />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.topBar}>
          <span className={styles.eyebrow}>{current.eyebrow}</span>
          <span className={styles.counter}>
            {current.index} / {current.total}
          </span>
        </div>

        <div className={styles.topRule} data-reveal-rule aria-hidden="true" />

        <div className={styles.bottomLayout}>
          <div ref={textGroupRef} className={styles.storyColumn}>
            <p className={styles.season}>{current.season}</p>

            <h2 id="showcase-heading" className={styles.title}>
              {current.nameLines.map((line) => (
                <span className="reveal-mask" key={line}>
                  <span className="reveal-line" data-reveal-line>
                    {line}
                  </span>
                </span>
              ))}
            </h2>

            <p className={styles.summary}>{current.summary}</p>

            <button
              ref={dossierBtnRef}
              type="button"
              className={styles.dossierLink}
              onClick={() => onInspectMaison(current)}
              data-cursor="OPEN"
            >
              <span>VIEW BRAND DOSSIER</span>
              <ArrowRight size={14} strokeWidth={1.5} className={styles.arrow} />
            </button>
          </div>

          <div className={styles.controlsColumn} aria-label="Featured maisons switcher">
            <div className={styles.dotsRow}>
              {PORTFOLIO_MAISONS.map((maison, idx) => (
                <button
                  key={maison.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`${styles.indexPill} ${
                    idx === activeIndex ? styles.activePill : ''
                  }`}
                  aria-label={`Show ${maison.name}`}
                  aria-pressed={idx === activeIndex}
                >
                  {maison.index}
                </button>
              ))}
            </div>

            <div className={styles.arrowsRow}>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => handleCycle(-1)}
                aria-label="Previous curated brand"
              >
                <ChevronLeft size={15} strokeWidth={1.5} />
                <span>PREV</span>
              </button>
              <button
                type="button"
                className={styles.navBtn}
                onClick={() => handleCycle(1)}
                aria-label="Next curated brand"
              >
                <span>NEXT</span>
                <ChevronRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
