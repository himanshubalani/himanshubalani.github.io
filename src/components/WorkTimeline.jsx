import { FaCode, FaEdit} from 'react-icons/fa';
import { FaFlutter } from 'react-icons/fa6';

const EXPERIENCES = [
  {
    company: 'ToolJet',
    role: 'Technical Content Writer Intern ↗',
    duration: 'Oct 2024 - Jan 2025',
    tech: 'Google Docs, Markdown, Research, SEO, Content Writing, User Experience',
    color: 'var(--color-royal-blue)',
    dotColor: 'var(--color-tooljet-blue)',
    Icon: FaEdit,
    href: 'https://himanshubalani.notion.site/My-Work-ToolJet-15022caf97e080d6850dd24468de50f7?pvs=4',
  },
  {
    company: 'Stardust IT Solutions',
    role: 'Flutter Developer Intern',
    duration: 'Sep 2023 - Nov 2023',
    tech: 'Tech Stack: Flutter, Dart, Figma, REST APIs, Git, Getx State Management',
    color: 'var(--color-light-lavender)',
    dotColor: 'var(--color-dark-purple)',
    Icon: FaFlutter,
  },
  {
    company: 'Keploy',
    role: 'API Fellowship / Keploy Ninja ↗',
    duration: 'Jan 2023 - Mar 2023',
    tech: 'Tech Stack: Nodejs, Expressjs, MongoDB, REST APIs, Git, Postman',
    color: 'var(--color-pale-yellow)',
    dotColor: 'var(--color-rusty-orange)',
    Icon: FaCode,
    href: 'https://himanshubalani.hashnode.dev/my-experience-with-keploy-api-fellowship',
  },
  {
    company: 'First Impression Technologies',
    role: 'Flutter Developer Intern ↗',
    duration: 'Nov 2021 - Feb 2022',
    tech: 'Tech Stack: Flutter, Dart, Java, Android Studio, Firebase',
    color: 'var(--color-light-peach)',
    dotColor: 'var(--color-dark-red)',
    Icon: FaFlutter,
    href: 'https://www.linkedin.com/company/first-impression-technologies/about/',
  },
];

export default function WorkTimeline() {
  return (
    <div className="timeline">
      <style>{`
        .timeline {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding-left: 2.5rem;
        }
        .timeline::before {
          content: '';
          position: absolute;
          left: 14px;
          top: 12px;
          bottom: 12px;
          width: 2px;
          background: var(--ink);
        }
        .timeline-item {
          position: relative;
          min-width: 0;
        }
        .timeline-dot {
          position: absolute;
          left: -2.5rem;
          top: 0.75rem;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #fff;
          font-size: 0.9rem;
        }
        .timeline-card {
          display: block;
          min-width: 0;
          overflow-wrap: anywhere;
          padding: 0.85rem 1rem;
          border-radius: var(--radius-md);
          border: 3px solid var(--tl-border, var(--color-black));
          background: var(--tl-bg, var(--tl-color));
          color: var(--tl-fg, var(--color-black));
        }
        [data-theme="dark"] .timeline-card {
          --tl-bg: var(--color-black);
          --tl-border: var(--tl-color);
          --tl-fg: var(--tl-color);
          box-shadow: 4px 4px 0 rgba(255, 255, 255, 0.15);
        }
      `}</style>

      {EXPERIENCES.map((exp) => {
        const CardTag = exp.href ? 'a' : 'div';
        return (
          <div key={exp.company} className="timeline-item">
            <span className="timeline-dot" style={{ backgroundColor: exp.dotColor }}>
              <exp.Icon />
            </span>
            <CardTag
              href={exp.href}
              target={exp.href ? '_blank' : undefined}
              rel={exp.href ? 'noopener noreferrer' : undefined}
              className="timeline-card"
              style={{ '--tl-color': exp.color }}
            >
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{exp.role}</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '2px' }}>{exp.company}</div>
              <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>{exp.duration}</div>
              <div style={{ fontWeight: 600, fontSize: '0.8rem', marginTop: '4px' }}>{exp.tech}</div>
            </CardTag>
          </div>
        );
      })}
    </div>
  );
}