import { useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { HeartIcon, SparkleIcon } from './Icons';

function shuffledIndices(length, avoidIndex = -1) {
  const indices = Array.from({ length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // Avoid repeating the note she just saw when starting a new cycle
  if (indices.length > 1 && indices[0] === avoidIndex) {
    [indices[0], indices[indices.length - 1]] = [indices[indices.length - 1], indices[0]];
  }
  return indices;
}

const BURST_VECTORS = [
  { bx: '-52px', by: '-68px', gold: false },
  { bx: '-22px', by: '-92px', gold: true },
  { bx: '8px', by: '-98px', gold: false },
  { bx: '38px', by: '-84px', gold: true },
  { bx: '60px', by: '-58px', gold: false },
  { bx: '-38px', by: '-44px', gold: true },
  { bx: '44px', by: '-36px', gold: false },
];

export default function RemindersSection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 });
  const [cardRef, cardVisible] = useReveal({ threshold: 0.15 });

  const notes = siteConfig.reminders.notes;
  const deckRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [clickCount, setClickCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const handleDrawNote = () => {
    if (deckRef.current.length === 0) {
      deckRef.current = shuffledIndices(notes.length, activeIndex);
    }
    const nextIdx = deckRef.current.shift();
    setActiveIndex(nextIdx);
    setClickCount((prev) => prev + 1);
    setBurstKey((prev) => prev + 1);
  };

  const currentNote = activeIndex >= 0 ? notes[activeIndex] : null;

  return (
    <section id="reminders" className="section" aria-labelledby="reminders-heading">
      <div className="container-narrow">
        <header
          ref={headerRef}
          className={`section-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-ornament" aria-hidden="true">
            <HeartIcon size={13} />
          </span>
          <h2 id="reminders-heading" className="section-title">
            {siteConfig.reminders.sectionTitle}
          </h2>
          <p className="section-subtitle">{siteConfig.reminders.sectionSubtitle}</p>
        </header>

        <div
          ref={cardRef}
          className={`reminders-card reveal${cardVisible ? ' is-visible' : ''}`}
        >
          <div className="reminder-stage" aria-live="polite" aria-atomic="true">
            {currentNote ? (
              <div key={clickCount} className="reminder-note">
                <p className="reminder-note-text">“{currentNote}”</p>
                <p className="reminder-note-meta">
                  Love note {String(activeIndex + 1).padStart(2, '0')} of{' '}
                  {String(notes.length).padStart(2, '0')}
                </p>
              </div>
            ) : (
              <p className="reminder-placeholder">{siteConfig.reminders.emptyHint}</p>
            )}
          </div>

          <div className="reminder-btn-wrap">
            <button
              id="love-reminder-btn"
              type="button"
              className="reminder-btn"
              onClick={handleDrawNote}
            >
              <span>{siteConfig.reminders.buttonLabel}</span>
            </button>

            {burstKey > 0 && (
              <div key={burstKey} className="burst-layer" aria-hidden="true">
                {BURST_VECTORS.map((v, i) => (
                  <span
                    key={i}
                    className={`burst-heart${v.gold ? ' is-gold' : ''}`}
                    style={{
                      '--bx': v.bx,
                      '--by': v.by,
                      animationDelay: `${i * 35}ms`,
                    }}
                  >
                    {v.gold ? <SparkleIcon size={14} /> : <HeartIcon size={14} />}
                  </span>
                ))}
              </div>
            )}
          </div>

          {clickCount > 0 && (
            <p className="reminder-counter">
              You&apos;ve opened {clickCount}{' '}
              {clickCount === 1 ? 'little reminder' : 'little reminders'} so far — and I still mean
              every word.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
