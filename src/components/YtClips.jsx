import { useRef } from 'react';
import { MdArrowBackIosNew, MdArrowForwardIos } from 'react-icons/md';
import LiveMusicPill from './LiveMusicPill';

const CLIPS = [
  {
    title: 'Akash and Yogini from Peerlist review my portfolio.',
    link: 'https://www.youtube.com/live/0x5m0K-82Rw?si=doAfF1ifEDYheA18&t=4090',
    uploader: 'TechThrusters',
    thumbnail: 'https://i.ytimg.com/vi/0x5m0K-82Rw/maxresdefault.jpg',
  },
  {
    title: 'The Studio Andrew replies to my comment in a video',
    link: 'https://www.youtube.com/clip/UgkxUgVSUq5sBVPYRmOgJc7quel95cUj5GpQ',
    uploader: 'The Studio',
    thumbnail: 'https://i.ytimg.com/vi/0oL_IT4hJp8/maxresdefault.jpg',
  },
  {
    title: 'I win GHW Security Opening Ceremony Surprise Surprise!',
    link: 'https://www.youtube.com/clip/UgkxKnwdjeHbtt59plTPjX99kD8dfX5V7bFZ',
    uploader: 'MLH',
    thumbnail: 'https://i.ytimg.com/vi/0ex5OyQvVQM/maxresdefault.jpg',
  },
  {
    title: 'Ryan and Mary showcase my Design, PS: I won a swag drop.',
    link: 'https://www.youtube.com/clip/UgkxYNicg4-eSQaR8Xz_TGaVPM4gWW7cO_qC',
    uploader: 'MLH',
    thumbnail: 'https://i.ytimg.com/vi/Ywe5JgzmmAU/maxresdefault.jpg',
  },
  {
    title: 'Mary and Jacklyn like my redesign',
    link: 'https://www.youtube.com/clip/UgkxzAhYPjFTCdaDzwjp-4SvA2-cuYOaWpUk',
    uploader: 'MLH',
    thumbnail: 'https://i.ytimg.com/vi/Y9WqSeFJYyU/maxresdefault.jpg',
  },
];

export default function YtClips() {
  const scrollerRef = useRef(null);

  const scrollByAmount = (dx) => {
    scrollerRef.current?.scrollBy({ left: dx, behavior: 'smooth' });
  };

  return (
    <div className="yt-wrapper">
      <style>{`
        .yt-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          min-width: 0;
          max-width: 100%;
        }
        .yt-box {
          flex: 1 1 0%;
          min-width: 0;
          width: 100%;
          padding: 0.75rem;
          border-radius: 18px;
          border: 3px solid var(--color-black);
          background: var(--color-offwhite);
          overflow: hidden;
        }
        [data-theme="dark"] .yt-box {
          background: var(--color-black);
          border-color: var(--color-coral-red);
        }
        .yt-scroll-btn {
          width: 40px;
          height: 40px;
          border-radius: 14px;
          border: 2px solid var(--color-black);
          background: var(--color-offwhite);
          color: var(--color-black);
          display: grid;
          place-items: center;
          cursor: pointer;
          flex-shrink: 0;
        }
        [data-theme="dark"] .yt-scroll-btn {
          background: var(--color-light-lime);
        }
        .yt-track {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
        }
        .yt-track::-webkit-scrollbar { display: none; }
        .yt-intro-card {
          min-width: 220px;
          padding: 1rem;
          border-radius: 12px;
          border: 2px solid var(--color-black);
          background: var(--color-offwhite);
          color: var(--color-black);
          font-family: 'Rubik', sans-serif;
          font-weight: 700;
          font-size: 0.9rem;
          line-height: 1.5;
          text-align: right;
          display: flex;
          align-items: flex-end;
          scroll-snap-align: start;
          transition: background-color 180ms ease;
        }
        .yt-intro-card:hover {
          background: var(--color-light-lime);
          color: var(--color-dark-lavender);
        }
        [data-theme="dark"] .yt-intro-card {
          background: var(--color-black);
          border-color: var(--color-coral-red);
          color: var(--color-coral-red);
        }
        [data-theme="dark"] .yt-intro-card:hover {
          background: var(--color-light-lime);
          color: var(--color-dark-lavender);
        }
        .yt-card {
          min-width: 230px;
          max-width: 230px;
          border-radius: 12px;
          border: 2px solid var(--color-black);
          background: var(--color-offwhite);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          scroll-snap-align: start;
          transition: background-color 180ms ease;
        }
        .yt-card:hover {
          background: var(--color-light-lime);
          color: var(--color-dark-lavender);
        }
        [data-theme="dark"] .yt-card {
          background: var(--color-black);
          border-color: var(--color-youtube);
          color: var(--color-white);
        }
        [data-theme="dark"] .yt-card:hover {
          background: var(--color-light-lime);
          color: var(--color-dark-lavender);
        }
        .yt-thumb {
          width: 100%;
          height: 125px;
          object-fit: cover;
          border-bottom: 2px solid var(--color-black);
        }
        [data-theme="dark"] .yt-thumb {
          border-bottom-color: var(--color-light-lime);
        }
        @media (max-width: 900px) {
          .yt-scroll-btn { display: none; }
          .yt-track { flex-direction: column; }
          .yt-intro-card { min-width: 100%; }
          .yt-card { min-width: 100%; max-width: 100%; flex-direction: row; height: 105px; }
          .yt-thumb { width: 135px; height: 100%; border-bottom: none; border-right: 2px solid var(--color-black); }
        }
      `}</style>

      <button
        className="yt-scroll-btn"
        aria-label="Scroll clips left"
        onClick={() => scrollByAmount(-300)}
      >
        <MdArrowBackIosNew />
      </button>

      <div className="yt-box">
        <LiveMusicPill />

        <div className="yt-track" ref={scrollerRef}>
          <div className="yt-intro-card">
            I've appeared in a few live streams over the years. Here are some available on YouTube.
          </div>

          {CLIPS.map((clip) => (
            <a
              key={clip.link}
              href={clip.link}
              target="_blank"
              rel="noopener noreferrer"
              className="yt-card"
            >
              <img src={clip.thumbnail} alt={clip.title} className="yt-thumb" loading="lazy" />
              <div style={{ padding: '0.6rem', fontFamily: "'Rubik', sans-serif" }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.3 }}>
                  {clip.title}
                </div>
                <div style={{ fontSize: '0.75rem', opacity: 0.75, marginTop: '4px' }}>
                  {clip.uploader}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <button
        className="yt-scroll-btn"
        aria-label="Scroll clips right"
        onClick={() => scrollByAmount(300)}
      >
        <MdArrowForwardIos />
      </button>
    </div>
  );
}