import { useEffect, useRef, useState } from 'react';
import StarlightCanvas from './components/StarlightCanvas';
import OpeningCurtain from './components/OpeningCurtain';
import Navigation from './components/Navigation';
import MusicToggle from './components/MusicToggle';
import LoveLetterSection from './components/LoveLetterSection';
import FiveMonthsSection from './components/FiveMonthsSection';
import RemindersSection from './components/RemindersSection';
import PromisesSection from './components/PromisesSection';
import FinalSurpriseSection from './components/FinalSurpriseSection';

export default function App() {
  // 'sealed' -> 'opening' (wax seal breaks, flap lifts, letter slides out) -> 'leaving' (reveal front page)
  const [introStage, setIntroStage] = useState('sealed');
  const [curtainHidden, setCurtainHidden] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const isRevealed = introStage === 'leaving';

  useEffect(() => {
    document.body.classList.toggle('is-locked', !isRevealed);
    return () => {
      document.body.classList.remove('is-locked');
      clearTimers();
    };
  }, [isRevealed]);

  const handleOpenSurprise = () => {
    if (introStage !== 'sealed') return;
    clearTimers();

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setAutoPlaySignal((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (prefersReduced) {
      setIntroStage('leaving');
      setCurtainHidden(true);
      return;
    }

    // Step 1: Break wax seal, lift top flap in 3D, slide letter card out
    setIntroStage('opening');
    setBurstSignal((prev) => prev + 1);

    // Step 2: Smoothly fade curtain away and unveil the front-page love letter
    const revealTimer = window.setTimeout(() => {
      setIntroStage('leaving');
      setBurstSignal((prev) => prev + 1);
    }, 1480);

    // Step 3: Unmount curtain once fade completes
    const unmountTimer = window.setTimeout(() => {
      setCurtainHidden(true);
    }, 2400);

    timersRef.current = [revealTimer, unmountTimer];
  };

  const handleReplay = () => {
    clearTimers();
    setCurtainHidden(false);
    window.requestAnimationFrame(() => {
      setIntroStage('sealed');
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
        stage={introStage}
        isHidden={curtainHidden}
        onOpen={handleOpenSurprise}
      />

      <Navigation isVisible={isRevealed} />

      <main
        className={`story-main${isRevealed ? ' is-revealed' : ''}`}
        aria-hidden={!isRevealed}
      >
        <LoveLetterSection />
        <FiveMonthsSection />
        <RemindersSection />
        <PromisesSection />
        <FinalSurpriseSection onWish={handleWish} onReplay={handleReplay} />
      </main>

      <MusicToggle isStoryOpen={isRevealed} autoPlaySignal={autoPlaySignal} />
    </div>
  );
}
