import BoxCircles from './BoxCircles';

export default function SocialLinkButton({
  href,
  icon,
  label,
  color,
  fullWidth = false,
}) {
  const normalizedLabel = label.toLowerCase();
  const platform = normalizedLabel.startsWith('github.com')
    ? 'github'
    : normalizedLabel.startsWith('x.com')
      ? 'x'
      : 'other';

  return (
    <a
      data-social={platform}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="hover-lift social-link-btn"
      style={{
        '--pf-color': color,
        display: fullWidth ? 'flex' : 'inline-flex',
        width: fullWidth ? '100%' : 'auto',
        maxWidth: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        padding: '0.55rem 0.75rem',
        borderRadius: 'var(--radius-sm)',
        border: '3px solid var(--sl-border, var(--color-black))',
        backgroundColor: 'var(--sl-bg, var(--pf-color))',
        color: '#ffffff',
        fontFamily: "'Quicksand', sans-serif",
        fontWeight: 700,
        fontSize: '0.9rem',
      }}
    >
      <style>{`
        [data-theme="dark"] .social-link-btn {
          --sl-bg: var(--color-black);
          --sl-border: var(--pf-color);
        }
        [data-theme="dark"] .social-link-btn:hover {
          --sl-bg: var(--pf-color);
        }
      `}</style>

      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        flex: '1 1 0%',
        minWidth: 0,
        overflow: 'hidden',
      }}>
        <span style={{
          display: 'inline-flex',
          flexShrink: 0,
          fontSize: '1.1rem',
        }}>
          {icon}
        </span>

        <span style={{
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {label}
        </span>
      </span>

      <span style={{ flexShrink: 0 }}>
        <BoxCircles count={1} color="var(--pf-color)" />
      </span>
    </a>
  );
}
