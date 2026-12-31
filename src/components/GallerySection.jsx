import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { resolveAsset, siteConfig } from '../config/siteConfig';
import { useReveal } from '../hooks/useReveal';
import {
  CloseIcon,
  HeartIcon,
  HorizonIcon,
  InfinityIcon,
  MoonIcon,
  SparkleIcon,
  StarsClusterIcon,
} from './Icons';

function PlaceholderMotif({ motif }) {
  switch (motif) {
    case 'moon':
      return <MoonIcon size={42} />;
    case 'sparkles':
      return <SparkleIcon size={32} />;
    case 'stars':
      return <StarsClusterIcon size={40} />;
    case 'horizon':
      return <HorizonIcon size={42} />;
    case 'infinity':
      return <InfinityIcon size={44} />;
    default:
      return <HeartIcon size={32} filled={false} />;
  }
}

function GalleryCard({ item, index, onSelect }) {
  const [ref, isVisible] = useReveal({ threshold: 0.12 });
  const [imageBroken, setImageBroken] = useState(false);

  const imageSrc = item.src?.trim() ? resolveAsset(item.src.trim()) : '';
  const showImage = Boolean(imageSrc) && !imageBroken;

  return (
    <div
      ref={ref}
      className={`reveal${isVisible ? ' is-visible' : ''}`}
      style={{ '--reveal-delay': `${Math.min(index * 70, 320)}ms` }}
    >
      <button
        id={`gallery-card-${item.id}`}
        type="button"
        className="polaroid-card"
        style={{ '--card-tilt': `${item.tilt}deg` }}
        onClick={() => onSelect({ item, imageSrc: showImage ? imageSrc : '' })}
        aria-label={`Open memory frame ${index + 1}: ${item.caption}`}
      >
        <div className="polaroid-frame">
          {showImage ? (
            <img
              src={imageSrc}
              alt={item.alt || item.caption}
              className="polaroid-img"
              loading="lazy"
              decoding="async"
              onError={() => setImageBroken(true)}
            />
          ) : (
            <div className="polaroid-placeholder">
              <div className="polaroid-placeholder-inner">
                <span className="polaroid-motif-icon">
                  <PlaceholderMotif motif={item.motif} />
                </span>
                <span className="polaroid-placeholder-label">
                  {siteConfig.gallery.placeholderTag}
                </span>
                <span className="polaroid-placeholder-sub">
                  Memory {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
          )}
        </div>

        <p className="polaroid-caption">{item.caption}</p>
        <p className="polaroid-index">Frame {String(index + 1).padStart(2, '0')}</p>
      </button>
    </div>
  );
}

export default function GallerySection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 });
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section id="gallery" className="section" aria-labelledby="gallery-heading">
      <div className="container">
        <header
          ref={headerRef}
          className={`section-header reveal${headerVisible ? ' is-visible' : ''}`}
        >
          <span className="section-ornament" aria-hidden="true">
            <SparkleIcon size={13} />
          </span>
          <h2 id="gallery-heading" className="section-title">
            {siteConfig.gallery.sectionTitle}
          </h2>
          <p className="section-subtitle">{siteConfig.gallery.sectionSubtitle}</p>
        </header>

        <div className="gallery-grid">
          {siteConfig.gallery.items.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {selected &&
        createPortal(
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selected.item.caption}
            onClick={() => setSelected(null)}
          >
            <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <button
                id="lightbox-close-btn"
                type="button"
                className="lightbox-close"
                onClick={() => setSelected(null)}
                aria-label="Close memory preview"
              >
                <CloseIcon size={18} />
              </button>

              <div className="lightbox-media">
                {selected.imageSrc ? (
                  <img src={selected.imageSrc} alt={selected.item.alt || selected.item.caption} />
                ) : (
                  <div className="polaroid-placeholder">
                    <div className="polaroid-placeholder-inner">
                      <span className="polaroid-motif-icon">
                        <PlaceholderMotif motif={selected.item.motif} />
                      </span>
                      <span className="polaroid-placeholder-label">
                        {siteConfig.gallery.placeholderTag}
                      </span>
                      <span className="polaroid-placeholder-sub">Ready for our photo</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="lightbox-caption">{selected.item.caption}</p>
              <p className="lightbox-note">
                {selected.imageSrc ? selected.item.alt : selected.item.note}
              </p>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
