import { useEffect, useId, useRef, useState } from 'react';
import BoxCircles from './BoxCircles';
import { CgArrowUp } from 'react-icons/cg';
import './OpenToWorkPill.css';

const OPPORTUNITIES = [
  'Research internships',
  'AI/ML engineering',
  'Developer tools',
  'Technical writing',
];

export default function OpenToWorkPill() {
  const [isTappedOpen, setIsTappedOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const cardId = useId();

  const isOpen = isTappedOpen || isHovered;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsTappedOpen(false);
        setIsHovered(false);
      }
    };

    const handlePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsTappedOpen(false);
        setIsHovered(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className={`otw-wrap${isOpen ? ' is-open' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        type="button"
        className="otw-pill hover-lift"
        aria-expanded={isOpen}
        aria-controls={cardId}
        onClick={() => setIsTappedOpen((prev) => !prev)}
      >
        <BoxCircles count={1} color="var(--color-light-lime)" />
        <span>available · summer &apos;27</span>
        <CgArrowUp className="otw-chevron" />
        <span>roles</span>
      </button>

      <div
        id={cardId}
        className="otw-card"
        role="region"
        aria-label="Availability details"
        aria-hidden={!isOpen}
      >
        <div className="otw-card-body">
          <p className="otw-timeline">
            available summer 2027 · MTech AI/ML, RBU
          </p>

          <ul className="otw-chips">
            {OPPORTUNITIES.map((item) => (
              <li key={item} className="otw-chip">
                {item}
              </li>
            ))}
          </ul>
            
          <div className="otw-card-footer">
            <span>hiring?</span>
            <a
              href="#socials"
              className="otw-cta"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                setIsTappedOpen(false);
                setIsHovered(false);
              }}
            >
              let&apos;s talk →
            </a>
            <BoxCircles count={1} color="var(--color-light-lime)" />
          </div>
        </div>
      </div>
    </div>
  );
}