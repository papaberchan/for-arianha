import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { HeartIcon } from './Icons';
import DistanceLine from './DistanceLine';

export default function LoveLetterSection() {
  const [heroRef, heroVisible] = useReveal({ threshold: 0.08 });
  const [sheetRef, sheetVisible] = useReveal({ threshold: 0.06 });

  const { letter } = siteConfig;

  return (
    <section id="letter" className="section letter-section" aria-labelledby="letter-heading">
      <div className="container-narrow">
        <header
          ref={heroRef}
          className={`letter-hero reveal${heroVisible ? ' is-visible' : ''}`}
        >
          <p className="letter-chapter-tag">{letter.chapterTag}</p>
          <h1 id="letter-heading" className="letter-headline">
            {letter.headline}
          </h1>
          <p className="letter-subdate">{letter.dateLabel}</p>
        </header>

        <article
          ref={sheetRef}
          className={`letter-sheet reveal${sheetVisible ? ' is-visible' : ''}`}
          style={{ '--reveal-delay': '120ms' }}
        >
          <div className="letter-seal-top" aria-hidden="true">
            <HeartIcon size={18} />
          </div>

          <div className="letter-meta-row">
            <span>To: Arianha</span>
            <span>{letter.dateLabel}</span>
          </div>

          <p className="letter-salutation">{letter.salutation}</p>

          <div className="letter-body">
            {letter.openingParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <blockquote className="letter-quote">
              <p>{letter.featuredQuote}</p>
            </blockquote>

            {letter.closingParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <p className="letter-ending-line">{letter.endingLine}</p>
          </div>

          <footer className="letter-signature">
            <span className="letter-signature-prefix">{letter.signaturePrefix}</span>
            <span className="letter-signature-name">{letter.signatureName}</span>
          </footer>
        </article>

        <DistanceLine />
      </div>
    </section>
  );
}
