import { useEffect, useRef, useState } from 'react';
import { resolveAsset, siteConfig } from '../config/siteConfig';
import { PauseIcon, PlayIcon } from './Icons';

/**
 * Floating background music control.
 * Renders strictly ONLY when `siteConfig.music.src` is provided.
 */
export default function MusicToggle({ isStoryOpen, autoPlaySignal = 0 }) {
  const src = resolveAsset(siteConfig.music.src?.trim());
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src || !audioRef.current) return;
    audioRef.current.volume = siteConfig.music.volume ?? 0.45;
  }, [src]);

  // Attempt soft playback when the user clicks "Open your little surprise"
  useEffect(() => {
    if (!src || !autoPlaySignal || !audioRef.current || hasError) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Browsers may block autoplay; the visible button lets her play manually.
        setIsPlaying(false);
      });
  }, [src, autoPlaySignal, hasError]);

  if (!src || hasError || !isStoryOpen) {
    return null;
  }

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasError(true));
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onError={() => setHasError(true)}
      />
      <button
        id="music-toggle-btn"
        type="button"
        className={`music-toggle${isPlaying ? ' is-playing' : ''}`}
        onClick={togglePlayback}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
      >
        <span className="music-disc" aria-hidden="true">
          {isPlaying ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
        </span>
        <span className="music-label">
          <span className="music-title">{siteConfig.music.title}</span>
          <span className="music-state">{isPlaying ? 'Playing' : 'Paused'}</span>
        </span>
      </button>
    </>
  );
}
