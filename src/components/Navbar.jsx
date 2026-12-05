import React, { useRef } from 'react';
import { BrandMark } from './BrandMark';
import { useMagnetic } from '../hooks';
import styles from './Navbar.module.css';

export function Navbar({
  isElevated,
  scrollProgress,
  isMenuOpen,
  onToggleMenu,
  onScrollTo,
}) {
  const menuBtnRef = useRef(null);
  useMagnetic(menuBtnRef, 0.22);

  return (
    <header
      className={`${styles.header} ${isElevated ? styles.elevated : ''}`}
      role="banner"
    >
      <div className={styles.inner}>
        <div className={styles.leftSlot}>
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('overview');
            }}
            className={styles.locationTag}
          >
            SEOUL · EST. 2025
          </a>
        </div>

        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onScrollTo('hero');
          }}
          className={styles.logoLink}
          aria-label="Lishishi Showroom — Return to top"
        >
          <BrandMark variant="dark" size="md" />
        </a>

        <div className={styles.rightSlot}>
          <button
            ref={menuBtnRef}
            type="button"
            className={`${styles.menuButton} ${isMenuOpen ? styles.open : ''}`}
            onClick={onToggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="showroom-nav-drawer"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className={styles.menuLines} aria-hidden="true">
              <span className={styles.lineTop} />
              <span className={styles.lineBottom} />
            </span>
          </button>
        </div>
      </div>

      <div
        className={styles.progressTrack}
        aria-hidden="true"
      >
        <div
          className={styles.progressBar}
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
