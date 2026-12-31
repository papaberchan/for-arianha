import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { MoonIcon } from './Icons';

export default function FinalSurpriseSection({ onWish, onReplay }) {
  const [ref, isVisible] = useReveal({ threshold: 0.16 });
  const [wished, setWished] = useState(false);

  const handleWish = () => {
    setWished(true);
    onWish?.();
  };

  return (
    <section id="always" className="finale-section" aria-labelledby="finale-heading">
      <div
        ref={ref}
        className={`container-narrow reveal${isVisible ? ' is-visible' : ''}`}
      >
        <div className="finale-moon-wrap" aria-hidden="true">
          <span className="finale-moon-glow" />
          <MoonIcon size={66} />
        </div>

        <h2 id="finale-heading" className="finale-headline">
          {siteConfig.finale.headline}
        </h2>

        <p className="finale-thankyou">{siteConfig.finale.thankYou}</p>

        <div className="finale-divider" aria-hidden="true" />

        <p className="finale-signoff">
          {siteConfig.finale.signoffLine1}
          {'\n'}
          {siteConfig.finale.signoffLine2}
        </p>

        <div className="finale-actions">
          <button
            id="new-year-wish-btn"
            type="button"
            className="finale-wish-btn"
            onClick={handleWish}
          >
            <span>
              {wished ? siteConfig.finale.wishSentLabel : siteConfig.finale.wishButtonLabel}
            </span>
          </button>

          <div className="finale-links">
            <a href="#letter" className="finale-text-link">
              {siteConfig.finale.topLabel}
            </a>
            <button type="button" className="finale-text-link" onClick={onReplay}>
              {siteConfig.finale.replayLabel}
            </button>
          </div>
        </div>

        <p className="site-footer-note">Made with all my heart for Arianha · Five Months &amp; Always</p>
      </div>
    </section>
  );
}
