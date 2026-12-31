import { siteConfig } from '../config/siteConfig';
import { HeartIcon, MoonIcon } from './Icons';

export default function OpeningCurtain({ isOpen, isHidden, onOpen }) {
  if (isHidden) return null;

  return (
    <section
      className={`opening-curtain${isOpen ? ' is-opening' : ''}`}
      aria-label="Opening surprise message for Arianha"
    >
      <div className="opening-moon" aria-hidden="true">
        <MoonIcon size={58} />
      </div>

      <div className="opening-card">
        <div className="opening-seal" aria-hidden="true">
          <HeartIcon size={24} />
        </div>

        <p className="opening-eyebrow">{siteConfig.opening.eyebrow}</p>
        <h2 className="opening-title">{siteConfig.opening.heading}</h2>
        <p className="opening-message">{siteConfig.opening.message}</p>

        <button
          id="open-surprise-btn"
          type="button"
          className="opening-cta"
          onClick={onOpen}
        >
          <span>{siteConfig.opening.buttonLabel}</span>
        </button>

        <p className="opening-whisper">{siteConfig.opening.note}</p>
      </div>
    </section>
  );
}
