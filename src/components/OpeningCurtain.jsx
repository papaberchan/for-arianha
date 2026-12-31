import { siteConfig } from '../config/siteConfig';
import { HeartIcon, MoonIcon, SparkleIcon } from './Icons';

const ENVELOPE_BURST = [
  { bx: '-90px', by: '-118px', gold: false, delay: '0.28s' },
  { bx: '-46px', by: '-148px', gold: true, delay: '0.36s' },
  { bx: '0px', by: '-162px', gold: false, delay: '0.32s' },
  { bx: '48px', by: '-144px', gold: true, delay: '0.4s' },
  { bx: '92px', by: '-112px', gold: false, delay: '0.34s' },
  { bx: '-68px', by: '-96px', gold: true, delay: '0.44s' },
  { bx: '70px', by: '-90px', gold: false, delay: '0.48s' },
];

export default function OpeningCurtain({ stage, isHidden, onOpen }) {
  if (isHidden) return null;

  const isOpening = stage === 'opening' || stage === 'leaving';
  const isLeaving = stage === 'leaving';

  const handleOpenClick = () => {
    if (stage !== 'sealed') return;
    onOpen();
  };

  return (
    <section
      className={`opening-curtain${isOpening ? ' is-unsealing' : ''}${isLeaving ? ' is-leaving' : ''}`}
      aria-label="Opening love letter envelope for Arianha"
    >
      <div className="opening-moon" aria-hidden="true">
        <MoonIcon size={54} />
      </div>

      <div className="opening-inner">
        <p className="opening-eyebrow">{siteConfig.opening.eyebrow}</p>

        {/* Interactive 3D sealed love-letter envelope */}
        <div className="envelope-stage">
          <div
            className="envelope-hitbox"
            role="button"
            tabIndex={stage === 'sealed' ? 0 : -1}
            aria-label="Open sealed love letter envelope for Arianha"
            onClick={handleOpenClick}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenClick();
              }
            }}
          >
            <div className="envelope-shadow" aria-hidden="true" />

            <div className="envelope-back" aria-hidden="true" />

            {/* Folded cream love letter peeking and sliding out when opened */}
            <div className="envelope-letter" aria-hidden="true">
              <div className="envelope-letter-stamp">
                <HeartIcon size={12} />
              </div>
              <p className="envelope-letter-salutation">
                {siteConfig.opening.envelopePreview || 'My dearest Arianha ♡'}
              </p>
              <span className="envelope-letter-line is-wide" />
              <span className="envelope-letter-line" />
              <span className="envelope-letter-line is-short" />
            </div>

            {/* Front diagonal burgundy envelope pocket */}
            <div className="envelope-pocket" aria-hidden="true">
              <div className="envelope-pocket-left" />
              <div className="envelope-pocket-right" />
              <div className="envelope-pocket-bottom" />
            </div>

            {/* Top triangular flap that rotates open in 3D */}
            <div className="envelope-flap" aria-hidden="true">
              <div className="envelope-flap-face" />
            </div>

            {/* Embossed burgundy heart wax seal */}
            <span className="envelope-wax-seal" aria-hidden="true">
              <HeartIcon size={20} />
            </span>

            {/* Soft burst of tiny hearts & sparkles rising from the open mail */}
            {isOpening && (
              <div className="envelope-burst" aria-hidden="true">
                {ENVELOPE_BURST.map((item, idx) => (
                  <span
                    key={idx}
                    className={`envelope-burst-item${item.gold ? ' is-gold' : ''}`}
                    style={{
                      '--bx': item.bx,
                      '--by': item.by,
                      animationDelay: item.delay,
                    }}
                  >
                    {item.gold ? <SparkleIcon size={15} /> : <HeartIcon size={14} />}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Welcome message & call-to-action */}
        <div className="opening-copy">
          <h2 className="opening-title">{siteConfig.opening.heading}</h2>
          <p className="opening-message">{siteConfig.opening.message}</p>

          <button
            id="open-surprise-btn"
            type="button"
            className="opening-cta"
            onClick={handleOpenClick}
            disabled={stage !== 'sealed'}
          >
            <span>{isOpening ? 'Opening your letter… ♡' : siteConfig.opening.buttonLabel}</span>
          </button>

          <p className="opening-whisper">{siteConfig.opening.note}</p>
        </div>
      </div>
    </section>
  );
}
