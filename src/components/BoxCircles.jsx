export default function BoxCircles({ count = 1, color, hoverEnabled = false }) {
  const darkFill = color || 'var(--surface)';

  return (
    <div
      className="box-circles"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        '--circle-dark-fill': darkFill,
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`box-circle ${hoverEnabled ? 'hover-lift' : ''}`}
          style={{
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            display: 'inline-block',
            backgroundColor:
              'color-mix(in srgb, var(--circle-fill, var(--color-white, #ffffff)) 50%, transparent)',
            border: '2px solid var(--circle-fill, var(--ink))',
          }}
        />
      ))}
    </div>
  );
}
