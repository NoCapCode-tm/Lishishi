import React from 'react';
import styles from './BrandMark.module.css';

export function BrandMark({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}) {
  return (
    <span
      className={`${styles.brandMark} ${styles[variant]} ${styles[size]} ${className}`}
    >
      <svg
        className={styles.emblem}
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5 41V16.5L20 4L35 16.5V41H5Z"
          stroke="currentColor"
          strokeWidth="1.65"
        />
        <text
          x="20"
          y="31.5"
          textAnchor="middle"
          fill="currentColor"
          className={styles.hangul}
        >
          슬
        </text>
      </svg>

      {showWordmark && (
        <span className={styles.wordmarkGroup}>
          <span className={styles.title}>LISHISHI</span>
          <span className={styles.subtitle}>SHOWROOM</span>
        </span>
      )}
    </span>
  );
}
