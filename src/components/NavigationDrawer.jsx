import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_ITEMS, SITE_CONFIG } from '../data/showroomData';
import { ensureGsapRegistered, prefersReducedMotion, gsap } from '../hooks';
import styles from './NavigationDrawer.module.css';

export function NavigationDrawer({
  isOpen,
  activeSection,
  onClose,
  onNavigate,
  onOpenInquiry,
}) {
  const drawerRef = useRef(null);
  const [seoulTime, setSeoulTime] = useState('KST · SEOUL');

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const formatSeoul = () => {
      try {
        const now = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Seoul',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setSeoulTime(`SEOUL ${now} KST`);
      } catch {
        setSeoulTime('SEOUL, SOUTH KOREA');
      }
    };
    formatSeoul();
    const timer = window.setInterval(formatSeoul, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isOpen || !drawerRef.current || typeof window === 'undefined' || prefersReducedMotion()) {
      return undefined;
    }

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from('[data-drawer-panel]', {
        y: -18,
        opacity: 0,
        duration: 0.45,
        ease: 'power3.out',
      });
      gsap.from('[data-drawer-item]', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.055,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });
    }, drawerRef);

    return () => ctx.revert();
  }, [isOpen]);

  return (
    <div
      id="showroom-nav-drawer"
      ref={drawerRef}
      className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
      aria-hidden={!isOpen}
    >
      <div className={styles.panel} data-drawer-panel>
        <div className={styles.topBar}>
          <span className={styles.clock}>{seoulTime}</span>
          <BrandMark variant="light" size="sm" />
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <span>CLOSE</span>
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.bodyGrid}>
          <nav className={styles.navList} aria-label="Showroom sections">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-drawer-item
                  className={`${styles.navItem} ${isActive ? styles.activeItem : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigate(item.id);
                  }}
                >
                  <span className={styles.navIndex}>{item.index}</span>
                  <span className={styles.navLabel}>{item.label}</span>
                  <ArrowUpRight className={styles.navArrow} size={20} strokeWidth={1.25} />
                </a>
              );
            })}
          </nav>

          <aside className={styles.metaColumn} data-drawer-item>
            <div className={styles.metaBlock}>
              <p className={styles.metaEyebrow}>HEADQUARTERS</p>
              <p className={styles.metaText}>{SITE_CONFIG.location}</p>
              <p className={styles.metaSub}>Contemporary Luxury Brand Hub · Est. 2025</p>
            </div>

            <div className={styles.metaBlock}>
              <p className={styles.metaEyebrow}>DIRECT DESK</p>
              <a href={SITE_CONFIG.phoneHref} className={styles.phoneLink}>
                <Phone size={14} strokeWidth={1.5} />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.officialDomain}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.textLink}
              >
                www.lishishishowroom.com
              </a>
            </div>

            <div className={styles.metaBlock}>
              <p className={styles.metaEyebrow}>CHANNELS</p>
              <div className={styles.socialLinks}>
                <a
                  href={SITE_CONFIG.socialLinks.companyLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn (Company) ↗
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram ↗
                </a>
                <a
                  href={SITE_CONFIG.socialLinks.founderLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Haie Jung Yoon (LinkedIn) ↗
                </a>
              </div>
            </div>

            <button
              type="button"
              className={styles.drawerCta}
              onClick={() => {
                onClose();
                onOpenInquiry('Brand Partnership');
              }}
            >
              <span>INITIATE PARTNERSHIP</span>
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
