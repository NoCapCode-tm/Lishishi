import React, { useMemo, useState, useCallback } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { NavigationDrawer } from './components/NavigationDrawer';
import { Hero } from './components/Hero';
import { Gateway } from './components/Gateway';
import { Capabilities } from './components/Capabilities';
import { MaisonShowcase } from './components/MaisonShowcase';
import { Leadership } from './components/Leadership';
import { InquiryCTA } from './components/InquiryCTA';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { InquiryModal } from './components/InquiryModal';
import { useLenisScroll, useScrollState, useBodyScrollLock } from './hooks';

const SECTION_IDS = ['hero', 'overview', 'capabilities', 'portfolio', 'leadership', 'contact'];

export function App() {
  const sectionList = useMemo(() => SECTION_IDS, []);
  const { scrollToTarget, setScrollPaused } = useLenisScroll();
  const { progress, isElevated, activeSection } = useScrollState(sectionList);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [inquiryState, setInquiryState] = useState({
    open: false,
    topic: 'South Korea Market Expansion',
  });

  const closeAllOverlays = useCallback(() => {
    setIsMenuOpen(false);
    setSelectedDetail(null);
    setInquiryState((prev) => ({ ...prev, open: false }));
  }, []);

  const hasActiveOverlay = isMenuOpen || Boolean(selectedDetail) || inquiryState.open;
  useBodyScrollLock(hasActiveOverlay, closeAllOverlays, setScrollPaused);

  const handleOpenInquiry = useCallback((topic = 'Brand Representation') => {
    setInquiryState({ open: true, topic });
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to Showroom Content
      </a>

      <CustomCursor />

      <Navbar
        isElevated={isElevated}
        scrollProgress={progress}
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onScrollTo={scrollToTarget}
      />

      <NavigationDrawer
        isOpen={isMenuOpen}
        activeSection={activeSection}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={scrollToTarget}
        onOpenInquiry={handleOpenInquiry}
      />

      <main id="main-content">
        <Hero
          onExplore={scrollToTarget}
          onOpenInquiry={handleOpenInquiry}
        />

        <Gateway onExploreCapabilities={scrollToTarget} />

        <Capabilities onSelectCapability={setSelectedDetail} />

        <MaisonShowcase onInspectMaison={setSelectedDetail} />

        <Leadership />

        <InquiryCTA onOpenInquiry={handleOpenInquiry} />
      </main>

      <Footer
        onNavigate={scrollToTarget}
        onOpenInquiry={handleOpenInquiry}
      />

      <DetailModal
        item={selectedDetail}
        onClose={() => setSelectedDetail(null)}
        onInquire={handleOpenInquiry}
      />

      <InquiryModal
        isOpen={inquiryState.open}
        initialTopic={inquiryState.topic}
        onClose={() => setInquiryState((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}

export default App;
