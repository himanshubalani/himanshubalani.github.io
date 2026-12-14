import BoxCircles from './BoxCircles';
import './BioPill.css';

export default function BioPill({
  href,
  children,
  color = 'var(--color-light-lime)',
}) {
  const isHash = href?.startsWith('#');
  const isExternal = href?.startsWith('http');

  const handleClick = (e) => {
    if (isHash) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className="bio-pill"
      style={{ '--bp-color': color }}
    >
      <BoxCircles count={1} color={color} />
      <span>{children}</span>
    </a>
  );
}