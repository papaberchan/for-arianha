import { useEffect, useRef, useState } from 'react';
import StarlightCanvas from './components/StarlightCanvas';
import OpeningCurtain from './components/OpeningCurtain';
import Navigation from './components/Navigation';
import MusicToggle from './components/MusicToggle';
import LoveLetterSection from './components/LoveLetterSection';
import FiveMonthsSection from './components/FiveMonthsSection';
import RemindersSection from './components/RemindersSection';
import GallerySection from './components/GallerySection';
import PromisesSection from './components/PromisesSection';
import FinalSurpriseSection from './components/FinalSurpriseSection';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [curtainHidden, setCurtainHidden] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const hideTimerRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('is-locked', !isOpen);
    return () => {
      document.body.classList.remove('is-locked');
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [isOpen]);

  const handleOpenSurprise = () => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    setIsOpen(true);
    setBurstSignal((prev) => prev + 1);
    setAutoPlaySignal((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });

    hideTimerRef.current = window.setTimeout(() => {
      setCurtainHidden(true);
    }, 1050);
  };

  const handleReplay = () => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    setCurtainHidden(false);
    // Wait one animation frame so the curtain mounts before fading back in
    window.requestAnimationFrame(() => {
      setIsOpen(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const handleWish = () => {
    setBurstSignal((prev) => prev + 1);
  };

  return (
    <div className="app-root">
      <StarlightCanvas burstSignal={burstSignal} />

      <OpeningCurtain
        isOpen={isOpen}
        isHidden={curtainHidden}
        onOpen={handleOpenSurprise}
      />

      <Navigation isVisible={isOpen} />

      <main
        className={`story-main${isOpen ? ' is-revealed' : ''}`}
        aria-hidden={!isOpen}
      >
        <LoveLetterSection />
        <FiveMonthsSection />
        <RemindersSection />
        <GallerySection />
        <PromisesSection />
        <FinalSurpriseSection onWish={handleWish} onReplay={handleReplay} />
      </main>

      <MusicToggle isStoryOpen={isOpen} autoPlaySignal={autoPlaySignal} />
    </div>
  );
}
