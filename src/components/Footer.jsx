import React from 'react';
import { Check, Copy, Share2, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG } from '../data/showroomData';
import { useShareLink } from '../hooks';
import styles from './Footer.module.css';

export function Footer({ onNavigate, onOpenInquiry }) {
  const {
    shareUrl,
    shareTargets,
    copied,
    copyShowroomLink,
    triggerNativeShare,
  } = useShareLink();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.topGrid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <BrandMark variant="light" size="md" />
            <p className={styles.brandSummary}>
              Seoul-based contemporary luxury fashion distribution, representation, and East
              Asian market expansion hub. Founded {SITE_CONFIG.foundedYear}.
            </p>
            <p className={styles.specialties}>
              {SITE_CONFIG.specialties.slice(0, 6).join(' · ')}
            </p>
          </div>

          {/* Showroom Coordinates & Direct Contact */}
          <div className={styles.contactCol}>
            <p className={styles.colLabel}>SEOUL SHOWROOM</p>
            <p className={styles.infoLine}>{SITE_CONFIG.location}</p>
            <a href={SITE_CONFIG.phoneHref} className={styles.infoLink}>
              Tel: {SITE_CONFIG.phoneDisplay} ({SITE_CONFIG.phoneRaw})
            </a>
            <a
              href={SITE_CONFIG.officialDomain}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.infoLink}
            >
              www.lishishishowroom.com ↗
            </a>
            <a
              href={shareUrl}
              className={styles.infoLink}
            >
              {SITE_CONFIG.cnameDomain}
            </a>
          </div>

          {/* Official Profiles & Sharing Hub */}
          <div className={styles.socialCol}>
            <p className={styles.colLabel}>CONNECT &amp; SHARE</p>
            <nav className={styles.socialList} aria-label="Official channels and sharing links">
              <a
                href={SITE_CONFIG.socialLinks.companyLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span>LinkedIn — Lishishi Showroom</span>
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span>Instagram — @lishishishowroom</span>
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.founderLinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                <span>LinkedIn — Haie Jung Yoon</span>
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
            </nav>

            <div className={styles.shareBar} aria-label="Share Lishishi Showroom">
              <button
                type="button"
                className={`${styles.shareBtn} ${styles.copyBtn}`}
                onClick={copyShowroomLink}
                aria-label="Copy showroom URL"
              >
                {copied ? <Check size={12} strokeWidth={1.8} /> : <Copy size={12} strokeWidth={1.5} />}
                <span>{copied ? 'COPIED' : 'COPY LINK'}</span>
              </button>

              <button
                type="button"
                className={styles.shareBtn}
                onClick={triggerNativeShare}
                aria-label="Share showroom page"
              >
                <Share2 size={12} strokeWidth={1.5} />
                <span>SHARE</span>
              </button>

              <a
                href={shareTargets.linkedInShare}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shareBtn}
                aria-label="Share Lishishi Showroom on LinkedIn"
              >
                <span>IN</span>
              </a>

              <a
                href={shareTargets.xShare}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shareBtn}
                aria-label="Share Lishishi Showroom on X"
              >
                <span>X</span>
              </a>

              <a
                href={shareTargets.emailShare}
                className={styles.shareBtn}
                aria-label="Share Lishishi Showroom via Email"
              >
                <span>MAIL</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © 2025–2026 {SITE_CONFIG.brandName}. All Rights Reserved.
          </p>

          <div className={styles.bottomLinks}>
            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('overview');
              }}
            >
              Overview
            </a>
            <a
              href="#capabilities"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('capabilities');
              }}
            >
              Capabilities
            </a>
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('portfolio');
              }}
            >
              Portfolio
            </a>
            <button
              type="button"
              className={styles.bottomInquire}
              onClick={() => onOpenInquiry('Private Showroom Inquiry')}
            >
              Private Inquiry
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
