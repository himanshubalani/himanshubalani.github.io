import { useEffect, useRef, useState } from 'react';
import { MdLightbulbOutline, MdMenu, MdClose, MdLaunch } from 'react-icons/md';
import { RiLightbulbFlashLine } from 'react-icons/ri';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'home', href: '#home', id: 'home' },
  { label: 'about', href: '#about', id: 'about' },
  { label: 'projects', href: '#projects', id: 'projects' },
  { label: 'socials', href: '#socials', id: 'socials' },
];

export default function Navbar({ activeSection, isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const hoverTimerRef = useRef(null);
  const waveEndTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(hoverTimerRef.current);
      clearTimeout(waveEndTimerRef.current);
    };
  }, []);

  // Replicates HertzAnimation (500ms arm delay -> 2s wave)
  const handleBlogEnter = () => {
    hoverTimerRef.current = setTimeout(() => {
      setIsWaving(true);
      waveEndTimerRef.current = setTimeout(() => setIsWaving(false), 2000);
    }, 500);
  };

  const handleBlogLeave = () => {
    clearTimeout(hoverTimerRef.current);
  };

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <a href="#home" className="nav-brand" onClick={(e) => scrollTo(e, '#home')}>
        himanshubalani
      </a>

      {/* Desktop Navigation */}
      <nav className="nav-actions desktop-only-links" aria-label="Primary">
        <a
          href="https://flowcv.com/resume/ndw4bwkh38"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link"
        >
          resume
        </a>

        {NAV_ITEMS.slice(0, 2).map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => scrollTo(e, item.href)}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
          >
            {item.label}
          </a>
        ))}

        {/* Blog button with Sine Wave hover state machine */}
        <a
          href="https://blog.himanshubalani.com?utm_source=portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className={`nav-link blog-btn ${isWaving ? 'is-waving' : ''}`}
          onMouseEnter={handleBlogEnter}
          onMouseLeave={handleBlogLeave}
        >
          <span className="blog-btn-content">
            blog <MdLaunch size={14} />
          </span>
          <span className="blog-wave" aria-hidden="true">
            <svg width="56" height="22" viewBox="0 0 56 22" fill="none">
              <line x1="0" y1="11" x2="56" y2="11" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <path
                className="wave-path"
                d="M0 11 Q 5 2, 10 11 T 20 11 T 30 11 T 40 11 T 50 11 T 56 11"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </span>
        </a>

        {NAV_ITEMS.slice(2).map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => scrollTo(e, item.href)}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
          >
            {item.label}
          </a>
        ))}

        <ThemeToggleButton isDark={isDark} onToggleTheme={onToggleTheme} />
      </nav>

      {/* Mobile Controls */}
      <div className="mobile-controls">
        <a
          href="https://flowcv.com/resume/ndw4bwkh38"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link"
        >
          resume
        </a>
        <ThemeToggleButton isDark={isDark} onToggleTheme={onToggleTheme} />
        <button
          className="mobile-menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="mobile-dropdown">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => scrollTo(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://blog.himanshubalani.com?utm_source=portfolio"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            blog ↗
          </a>
        </div>
      )}
    </header>
  );
}

function ThemeToggleButton({ isDark, onToggleTheme }) {
  return (
    <button
      className="theme-toggle"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <span className="theme-toggle-icon">
        {isDark ? <RiLightbulbFlashLine /> : <MdLightbulbOutline />}
      </span>
      <span className="theme-tooltip">{isDark ? 'Dawn' : 'Dusk'}</span>
    </button>
  );
}