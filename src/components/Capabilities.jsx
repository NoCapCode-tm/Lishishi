import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import repImg from '../assets/images/service-representation.jpg';
import wholesaleImg from '../assets/images/service-wholesale.jpg';
import expansionImg from '../assets/images/service-expansion.jpg';
import { CAPABILITIES_COPY } from '../data/showroomData';
import { useSectionReveal, useParallax } from '../hooks';
import styles from './Capabilities.module.css';

const IMAGE_MAP = {
  representation: repImg,
  wholesale: wholesaleImg,
  expansion: expansionImg,
};

export function Capabilities({ onSelectCapability }) {
  const sectionRef = useRef(null);
  const centerCardRef = useRef(null);

  useSectionReveal(sectionRef);
  useParallax(centerCardRef, { yPercent: -7, minWidth: 1024 });

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className={styles.capabilities}
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <div className={styles.headerGrid}>
          <p className={styles.eyebrow} data-reveal-fade>
            {CAPABILITIES_COPY.eyebrow}
          </p>

          <h2 id="capabilities-heading" className={styles.heading}>
            {CAPABILITIES_COPY.headingLines.map((line) => (
              <span className="reveal-mask" key={line}>
                <span className="reveal-line" data-reveal-line>
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p className={styles.intro} data-reveal-fade>
            {CAPABILITIES_COPY.intro}
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {CAPABILITIES_COPY.items.map((item, idx) => {
            const isMiddle = idx === 1;
            return (
              <article
                key={item.id}
                ref={isMiddle ? centerCardRef : null}
                className={`${styles.card} ${isMiddle ? styles.cardOffset : ''}`}
              >
                <button
                  type="button"
                  className={styles.cardTrigger}
                  onClick={() => onSelectCapability(item)}
                  data-cursor="VIEW"
                  aria-label={`${item.title} — Inspect capability`}
                >
                  <div className={styles.cardMedia} data-reveal-curtain>
                    <img
                      src={IMAGE_MAP[item.imageKey]}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                      className={styles.cardImage}
                    />
                  </div>

                  <div className={styles.cardRule} data-reveal-rule />

                  <div className={styles.cardMeta}>
                    <span>{item.index}</span>
                    <span>{item.tag}</span>
                  </div>

                  <div className={styles.titleRow}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.4}
                      className={styles.cardIcon}
                      aria-hidden="true"
                    />
                  </div>

                  <p className={styles.cardSummary}>{item.summary}</p>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
