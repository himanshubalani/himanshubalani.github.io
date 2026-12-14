import BoxCircles from './BoxCircles';

export default function NeoBrutalBox({ headerText, headerColor, children, className = '' }) {
  return (
    <div
      className={`neo-box ${className}`}
      style={{
        '--accent': headerColor,
        backgroundColor: 'var(--surface)',
        border: 'var(--border-width) solid var(--box-border, var(--color-black))',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-offset) var(--box-border, var(--color-black))',
        overflow: 'hidden',
      }}
    >
      <style>{`
        [data-theme="dark"] .neo-box {
          --box-border: var(--accent);
          --circle-border: var(--accent);
        }
        [data-theme="dark"] .neo-box-header {
          background-color: var(--color-black) !important;
          color: var(--accent) !important;
        }
      `}</style>
      <div
        className="neo-box-header"
        style={{
          backgroundColor: headerColor,
          color: 'var(--color-black)',
          borderBottom: 'var(--border-width) solid var(--box-border, var(--color-black))',
          padding: '0.75rem 1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontWeight: 700,
          fontSize: '1.15rem',
        }}
      >
        <span>{headerText}</span>
        <BoxCircles count={3} color="var(--accent, #fff)" hoverEnabled />
      </div>
      <div style={{ padding: '1rem' }}>{children}</div>
    </div>
  );
}