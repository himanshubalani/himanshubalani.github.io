import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiPeerlist } from 'react-icons/si';
import LanguageBox from '../components/LanguageBox';
import NeoBrutalButton from '../components/NeoBrutalButton';
import OpenToWorkPill from '../components/OpenToWorkPill';
import './HomeSection.css';

const HOME_SOCIALS = [
  {
    label: 'Email',
    href: 'https://mail.google.com/mail/u/0/?to=hello@himanshubalani.com&fs=1&tf=cm',
    color: 'var(--color-email)',
    Icon: FaEnvelope,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/himanshubalani',
    color: '#000000',
    Icon: FaGithub,
  },
  {
    label: 'Peerlist',
    href: 'https://www.peerlist.io/himanshubalani/',
    color: 'var(--color-peerlist)',
    Icon: SiPeerlist,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/himanshubalani/',
    color: 'var(--color-linkedin)',
    Icon: FaLinkedinIn,
  },
  {
  label: 'Twitter',
  href: 'https://twitter.com/himanshubalani5',
  color: 'var(--color-xtwitter)',
  Icon: FaXTwitter,
  iconcolor: 'var(--color-black)',
},
];

export default function HomeSection({ isDark }) {
  return (
    <section id="home" className="home-section">
      <div className="home-hero">
        <OpenToWorkPill />
        <div className="hero-headline">
          <span className="kenobi-wrap hover-lift">
            <span>Hello there,</span>
            <span className="kenobi-sub">General Kenobi</span>
          </span>
          <span>I am</span>
          <NeoBrutalButton
            text="Himanshu Balani ↵"
            href="#about"
            color={isDark ? 'var(--color-primary-purple)' : 'var(--color-white)'}
            style={{ fontSize: 'inherit', padding: '0.55rem 1.35rem' }}
          />
        </div>

        <div className="motto-row">
          <span>Sometimes</span>
          <LanguageBox
            text="Designing ᵈ"
            href="https://www.figma.com/design/pXJzYIhRhaEgpSwTWWJUwJ/FIGMA-DESIGN-PORTFOLIO?node-id=0-1&t=SEmMpv3UIPOX52fu-0"
            fontSize="inherit"
          />
          <span>Sometimes</span>
          <LanguageBox
            text="Coding ᶜ"
            href="https://github.com/himanshubalani"
            fontSize="inherit"
          />
          <span>Always</span>
          <LanguageBox text="Engineering" fontSize="inherit" />
        </div>
      </div>

      {/* Desktop Keyboard Shortcuts Ribbon */}
      <div className="shortcuts-banner">
        Shortcuts — Enter: About &nbsp;&nbsp; D: Figma Portfolio &nbsp;&nbsp; C: GitHub Profile
      </div>

      {/* Floating Quick Socials */}
      <div className="home-socials">
        {HOME_SOCIALS.map(({ label, href, color, Icon, iconcolor }) => (
  <a
    key={label}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className={`home-social-btn ${label === 'Twitter' ? 'x-social-btn' : ''} hover-lift`}
    style={{ backgroundColor: color }}
  >
    <Icon style={iconcolor ? { color: iconcolor } : undefined} />
  </a>
))}
      </div>
    </section>
  );
}