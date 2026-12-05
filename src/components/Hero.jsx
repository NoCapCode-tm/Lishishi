import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import heroPortrait from '../assets/images/hero-model.jpg';
import { SITE_CONFIG } from '../data/showroomData';
import {
  ensureGsapRegistered,
  prefersReducedMotion,
  gsap,
  useMagnetic,
} from '../hooks';
import styles from './Hero.module.css';

export function Hero({ onExplore, onOpenInquiry }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const watermarkRef = useRef(null);
  const ctaRef = useRef(null);

  useMagnetic(ctaRef, 0.22);

  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope || typeof window === 'undefined' || prefersReducedMotion()) return undefined;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // Smooth cinema scale settle on the portrait (keeps opacity: 1 for instant LCP)
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.07 },
          {
            scale: 1,
            duration: 1.7,
            ease: 'power3.out',
          }
        );

        gsap.to(bgRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (watermarkRef.current) {
        gsap.from(watermarkRef.current, {
          scale: 0.92,
          opacity: 0,
          duration: 1.35,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        gsap.to(watermarkRef.current, {
          yPercent: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.from('[data-hero-line]', {
        yPercent: 105,
        opacity: 0,
        duration: 1.15,
        stagger: 0.1,
        delay: 0.12,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-hero-fade]', {
        y: 22,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        delay: 0.32,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div className={styles.mediaBackdrop}>
        <img
          ref={bgRef}
          src={heroPortrait}
          alt="Monochrome editorial portrait of a Korean fashion model representing Lishishi Showroom Seoul"
          width="1376"
          height="768"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className={styles.portrait}
        />
        <div className={styles.scrim} aria-hidden="true" />
      </div>

      {/* Signature centered Hangul mark over portrait */}
      <div
        ref={watermarkRef}
        className={styles.watermark}
        aria-hidden="true"
      >
        {SITE_CONFIG.hangulMark}
      </div>

      <div className={`container ${styles.contentLayer}`}>
        <div className={styles.bottomRow}>
          <div className={styles.headlineCol}>
            <h1 id="hero-heading" className={styles.headline}>
              <span className="reveal-mask">
                <span className="reveal-line" data-hero-line>
                  Connecting Global Fashion Brands
                </span>
              </span>
              <span className="reveal-mask">
                <span className="reveal-line" data-hero-line>
                  with South Korea’s Luxury Market
                </span>
              </span>
            </h1>
            <p className={styles.subtitle} data-hero-fade>
              An elite Seoul showroom and distribution hub bridging independent international
              labels with contemporary East Asian luxury retail.
            </p>
          </div>

          <div className={styles.ctaCol} data-hero-fade>
            <button
              ref={ctaRef}
              type="button"
              className={styles.primaryCta}
              onClick={() => onOpenInquiry('Seoul Market Entry')}
              data-cursor="INQUIRE"
            >
              <span>PARTNER WITH US</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </button>

            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                onExplore('overview');
              }}
              className={styles.scrollPrompt}
            >
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={11} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
