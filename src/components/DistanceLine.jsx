import { siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';

/**
 * Minimal, poetic LDR visual reminder: two glowing lights connected by a single arc.
 */
export default function DistanceLine() {
  const [ref, isVisible] = useReveal({ threshold: 0.25 });

  return (
    <div
      ref={ref}
      className={`distance-motif reveal${isVisible ? ' is-visible' : ''}`}
      aria-label={siteConfig.distanceNote.caption}
    >
      <div className="distance-track">
        <div className="distance-point">
          <span className="distance-dot" aria-hidden="true" />
          <span className="distance-place">{siteConfig.distanceNote.leftPlace}</span>
        </div>

        <div className="distance-arc" aria-hidden="true">
          <svg viewBox="0 0 260 44" preserveAspectRatio="none">
            <defs>
              <linearGradient id="distanceArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f4c7d3" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#fdf6ef" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#efd0a6" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path
              d="M4 34 Q 130 -6 256 34"
              fill="none"
              stroke="url(#distanceArcGrad)"
              strokeWidth="1.4"
              strokeDasharray="4 6"
            />
            <path
              d="M130 10.5l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4 1.4-3.4z"
              fill="#fdf6ef"
            />
          </svg>
        </div>

        <div className="distance-point">
          <span className="distance-dot is-gold" aria-hidden="true" />
          <span className="distance-place">{siteConfig.distanceNote.rightPlace}</span>
        </div>
      </div>

      <p className="distance-caption">{siteConfig.distanceNote.caption}</p>
    </div>
  );
}
