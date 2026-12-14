import SocialLinkButton from './SocialLinkButton';

export default function LinkCard({
  href,
  imageUrl,
  label,
  icon,
  frameColor,
  buttonColor,
  wide = false,
}) {
  return (
    <div
      className="hover-lift link-card-wrap"
      style={{
        position: 'relative',
        '--frame-color': frameColor,
        height: wide ? '190px' : '260px',
      }}
    >
      <style>{`
        .link-card-frame {
          display: block;
          width: 100%;
          height: 100%;
          padding: 6px;
          border-radius: 20px;
          border: 2px solid var(--lc-border, var(--color-black));
          background: var(--lc-bg, var(--frame-color));
        }
        .link-card-inner {
          width: 100%;
          height: 100%;
          border-radius: 15px;
          border: 1.5px solid var(--lc-border, var(--color-black));
          overflow: hidden;
        }
        .link-card-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        [data-theme="dark"] .link-card-frame {
          --lc-bg: var(--color-black);
          --lc-border: var(--frame-color);
        }
      `}</style>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="link-card-frame"
      >
        <div className="link-card-inner">
          <img src={imageUrl} alt={label} loading="lazy" />
        </div>
      </a>

      <div style={{ position: 'absolute', top: '-10px', left: '-10px', zIndex: 2 }}>
        <SocialLinkButton
          href={href}
          icon={icon}
          label={label}
          color={buttonColor}
        />
      </div>
    </div>
  );
}