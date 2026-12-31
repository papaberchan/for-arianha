import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { SparkleIcon, StarOutlineIcon } from './Icons';

const STORAGE_KEY = 'arianha_kept_promises_v1';

function readKeptPromises() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function PromisesSection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 });
  const [listRef, listVisible] = useReveal({ threshold: 0.08 });
  const [kept, setKept] = useState(() =>
    typeof window !== 'undefined' ? readKeptPromises() : [],
  );

  const togglePromise = (roman) => {
    setKept((prev) => {
      const next = prev.includes(roman) ? prev.filter((item) => item !== roman) : [...prev, roman];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions in private browsing modes.
      }
      return next;
    });
  };

  const allLit = kept.length === siteConfig.promises.items.length;

  return (
    <section id="promises" className="section" aria-labelledby="promises-heading">
      <div className="container-narrow">
        <header
          ref={headerRef}
          className={`section-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-ornament" aria-hidden="true">
            <SparkleIcon size={13} />
          </span>
          <h2 id="promises-heading" className="section-title">
            {siteConfig.promises.sectionTitle}
          </h2>
          <p className="section-subtitle">{siteConfig.promises.sectionSubtitle}</p>
        </header>

        <ul
          ref={listRef}
          className={`promises-list reveal${listVisible ? ' is-visible' : ''}`}
        >
          {siteConfig.promises.items.map((item) => {
            const isKept = kept.includes(item.roman);
            return (
              <li key={item.roman}>
                <button
                  id={`promise-${item.roman.toLowerCase()}`}
                  type="button"
                  className={`promise-btn${isKept ? ' is-kept' : ''}`}
                  aria-pressed={isKept}
                  onClick={() => togglePromise(item.roman)}
                >
                  <span className="promise-roman" aria-hidden="true">
                    {item.roman}
                  </span>
                  <span className="promise-copy">
                    <span className="promise-text">{item.text}</span>
                    <span className="promise-sub">{item.sub}</span>
                  </span>
                  <span className="promise-seal" aria-hidden="true">
                    <StarOutlineIcon size={16} filled={isKept} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="promises-footer">
          {allLit
            ? 'Every single promise, glowing and held close for you, babhiee. ♡'
            : kept.length > 0
              ? `${kept.length} of ${siteConfig.promises.items.length} promises lit up tonight.`
              : 'Tap any promise to keep its light glowing.'}
        </p>
      </div>
    </section>
  );
}
