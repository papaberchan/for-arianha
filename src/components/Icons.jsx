import React from 'react';

export function HeartIcon({ size = 18, filled = true, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? 0 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 20.6s-7.4-4.7-9.2-9C1.4 8.2 3.6 4.6 7.2 4.3c2-.2 3.7.9 4.8 2.6 1.1-1.7 2.8-2.8 4.8-2.6 3.6.3 5.8 3.9 4.4 7.3-1.8 4.3-9.2 9-9.2 9z" />
    </svg>
  );
}

export function SparkleIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2l2.1 6.9L21 11l-6.9 2.1L12 20l-2.1-6.9L3 11l6.9-2.1L12 2z" />
    </svg>
  );
}

export function StarOutlineIcon({ size = 18, filled = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l2.6 5.6L21 9.5l-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.4-.9L12 3z" />
    </svg>
  );
}

export function MoonIcon({ size = 48, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M42.5 11.2A22.2 22.2 0 1 0 53 43.7 17.6 17.6 0 0 1 42.5 11.2z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      <path
        d="M48 16l1.3 3.7L53 21l-3.7 1.3L48 26l-1.3-3.7L43 21l3.7-1.3L48 16z"
        fill="#fff6ee"
      />
      <circle cx="54" cy="31" r="1.4" fill="#f4c7d3" />
    </svg>
  );
}

export function StarsClusterIcon({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 7l1.8 5.2L23 14l-5.2 1.8L16 21l-1.8-5.2L9 14l5.2-1.8L16 7z" fill="currentColor" />
      <path d="M29 19l1.2 3.3 3.3 1.2-3.3 1.2L29 28l-1.2-3.3-3.3-1.2 3.3-1.2L29 19z" fill="#f4c7d3" />
      <circle cx="11" cy="29" r="1.5" fill="#fff6ee" opacity="0.85" />
    </svg>
  );
}

export function HorizonIcon({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 31h36" opacity="0.7" />
      <path d="M11 36h26" opacity="0.38" />
      <path d="M15 31a9 9 0 0 1 18 0" />
      <path d="M24 14v3M14.5 18.5l2 2M33.5 18.5l-2 2" opacity="0.75" />
    </svg>
  );
}

export function InfinityIcon({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.5 18c-3.8 0-6.5 2.6-6.5 6s2.7 6 6.5 6c5.1 0 7.9-12 13-12 3.8 0 6.5 2.6 6.5 6s-2.7 6-6.5 6c-5.1 0-7.9-12-13-12z" />
    </svg>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function PlayIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 5.2v13.6a1 1 0 0 0 1.5.86l11.2-6.8a1 1 0 0 0 0-1.72L8.5 4.34A1 1 0 0 0 7 5.2z" />
    </svg>
  );
}

export function PauseIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect x="6" y="5" width="4.2" height="14" rx="1.2" />
      <rect x="13.8" y="5" width="4.2" height="14" rx="1.2" />
    </svg>
  );
}
