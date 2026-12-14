import { useEffect, useRef, useState } from 'react';
import { SiYoutubemusic } from 'react-icons/si';
import BoxCircles from './BoxCircles';

const FIREBASE_URL =
  'https://yt-music-tracker-67834-default-rtdb.asia-southeast1.firebasedatabase.app/live_music.json';

function normalizeHex(raw) {
  if (!raw || typeof raw !== 'string') return '#FF0000';
  let hex = raw.trim().replace(/^0xFF/i, '').replace(/^#/, '');
  if (hex.length === 8) hex = hex.slice(2); // strip alpha if AARRGGBB
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) return '#FF0000';
  return `#${hex}`;
}

// Replace /1000x1000bb.jpg with /100x100bb.jpg for Apple Music URLs
function getOptimizedAlbumArt(url) {
  if (!url) return '';
  return url.replace(/\/\d+x\d+bb\.(jpg|webp|png)$/i, '/100x100bb.$1');
}


function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Mixes dark colors toward white so they remain readable on #121212 in dark mode
function ensureReadableOnDark(hex) {
  if (getLuminance(hex) >= 0.22) return hex;
  const mix = (start) => Math.round(start + (255 - start) * 0.45)
    .toString(16)
    .padStart(2, '0');
  const r = mix(parseInt(hex.slice(1, 3), 16));
  const g = mix(parseInt(hex.slice(3, 5), 16));
  const b = mix(parseInt(hex.slice(5, 7), 16));
  return `#${r}${g}${b}`;
}

export default function LiveMusicPill() {
  const [music, setMusic] = useState(null);
  const [shouldFetch, setShouldFetch] = useState(false);
  const anchorRef = useRef(null);

  useEffect(() => {
    const el = anchorRef.current;
    if (!el || shouldFetch) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldFetch(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldFetch]);

  useEffect(() => {
    if (!shouldFetch) return;

    let active = true;
    const fetchMusic = async () => {
      try {
        const res = await fetch(FIREBASE_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (active) setMusic(data);
      } catch {
        // Silent fallback if offline
      }
    };

    fetchMusic();
    const id = setInterval(fetchMusic, 15000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [shouldFetch]);

  if (!music || music.isPlaying === false) {
    return <div ref={anchorRef} aria-hidden="true" />;
  }

  const title = music.title || 'Unknown';
  const artist = music.artist || 'Unknown';
  const albumArt = getOptimizedAlbumArt(music.albumArt);
  const albumSize = 26;

  const dominantColor = normalizeHex(music.albumColor);
  const darkAccentColor = ensureReadableOnDark(dominantColor);
  const lightText = getLuminance(dominantColor) < 0.5;
  const ytUrl = `https://music.youtube.com/search?q=${encodeURIComponent(`${title} ${artist}`)}`;

  return (
    <a
      href={ytUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="live-music-pill"
      style={{
        '--dom-color': dominantColor,
        '--dark-accent': darkAccentColor,
        '--pill-text': lightText ? 'var(--color-white)' : 'var(--color-black)',
      }}
      ref={anchorRef}
    >
      <style>{`
        .live-music-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.6rem;
          padding: 0.45rem 0.75rem;
          border-radius: 14px;
          border: 2px solid var(--color-black);
          background-color: var(--dom-color);
          color: var(--pill-text);
          --circle-border: var(--color-black);
          font-family: 'Quicksand', sans-serif;
          font-weight: 700;
          font-size: 0.85rem;
          margin-bottom: 0.65rem;
          transition: background-color 200ms ease, color 200ms ease, border-color 200ms ease;
        }
        .live-music-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          min-width: 0;
        }
        .live-music-art {
          width: 26px;
          height: 26px;
          border-radius: 6px;
          object-fit: cover;
          flex-shrink: 0;
        }
        .live-music-track {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        [data-theme="dark"] .live-music-pill {
          background-color: var(--color-black);
          border-color: var(--dark-accent);
          color: var(--dark-accent);
          --circle-border: var(--dark-accent);
        }
        [data-theme="dark"] .live-music-pill:hover {
          background-color: var(--dom-color);
          border-color: var(--dom-color);
          color: var(--pill-text);
          --circle-border: var(--pill-text);
        }
      `}</style>

      <div className="live-music-left">
        <SiYoutubemusic size={18} style={{ flexShrink: 0 }} />
        <span style={{ flexShrink: 0 }}>listening to</span>
        {albumArt && (
          <img
            src={albumArt}
            alt={title}
            className="live-music-art"
            referrerPolicy="no-referrer"
            width={albumSize}
            height={albumSize}
            loading="lazy"
          />
        )}
        <span className="live-music-track">
          {title} by {artist}
        </span>
      </div>
      <BoxCircles count={1} color="var(--dom-color)" />
    </a>
  );
}