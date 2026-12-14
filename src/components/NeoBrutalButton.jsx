export default function NeoBrutalButton({
  text,
  href,
  color = 'var(--color-white)',
  onClick,
  style = {},
}) {
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (href?.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href={href || '#'}
      onClick={handleClick}
      className="hover-lift neo-btn"
      style={{
        '--btn-accent': color,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        border: '3px solid var(--btn-border, var(--color-black))',
        backgroundColor: 'var(--btn-bg, var(--btn-accent))',
        color: 'var(--btn-fg, var(--color-black))',
        boxShadow: '3px 3px 0px var(--btn-border, var(--color-black))',
        fontWeight: 700,
        cursor: 'pointer',
        textAlign: 'center',
        ...style,
      }}
    >
      <style>{`
        [data-theme="dark"] .neo-btn {
          --btn-bg: var(--color-black);
          --btn-border: var(--btn-accent);
          --btn-fg: var(--btn-accent);
        }
      `}</style>
      {text}
    </a>
  );
}