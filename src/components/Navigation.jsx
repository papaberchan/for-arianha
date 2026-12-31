import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { CloseIcon, HeartIcon, MenuIcon } from './Icons';

const NAV_ITEMS = [
  { id: 'letter', label: 'My Letter' },
  { id: 'five-months', label: '5 Months' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'promises', label: 'Promises' },
  { id: 'always', label: 'Always' },
];

export default function Navigation({ isVisible }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('letter');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header${isVisible ? '' : ' is-hidden'}`}>
        <div className="container nav-inner">
          <a href="#letter" className="nav-brand" onClick={handleLinkClick}>
            <span className="nav-brand-heart">
              <HeartIcon size={16} />
            </span>
            <span>{siteConfig.brand.label}</span>
          </a>

          <nav aria-label="Story sections">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeId === item.id ? 'is-active' : ''}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            id="mobile-menu-toggle"
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={20} />}
          </button>
        </div>

        <div
          className="scroll-progress"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </header>

      <nav
        id="mobile-nav-drawer"
        className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <ul className="mobile-drawer-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeId === item.id ? 'is-active' : ''}
                onClick={handleLinkClick}
              >
                <span>{item.label}</span>
                <HeartIcon size={13} filled={activeId === item.id} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
