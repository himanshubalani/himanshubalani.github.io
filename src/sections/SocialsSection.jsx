import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter, FaRegEnvelope } from 'react-icons/fa6';
import { SiDiscord, SiLetterboxd, SiGooglescholar } from 'react-icons/si';
import SocialLinkButton from '../components/SocialLinkButton';

const SOCIALS = [
  {
    href: 'https://mail.google.com/mail/u/0/?to=hello@himanshubalani.com&fs=1&tf=cm',
    icon: <FaRegEnvelope />,
    label: 'hello@himanshubalani.com',
    color: 'var(--color-email)',
  },
  {
    href: 'https://github.com/himanshubalani/?ref=portfolio&utm_medium=website',
    icon: <FaGithub />,
    label: 'github.com/himanshubalani',
    color: 'var(--color-github)',
  },
  {
    href: 'https://peerlist.io/himanshubalani?ref=portfolio&utm_medium=website',
    icon: <img src="/images/peerlist_icon2.png" alt="" width={18} height={18} />,
    label: 'peerlist.io/himanshubalani',
    color: 'var(--color-peerlist)',
  },
  {
    href: 'https://www.linkedin.com/in/himanshubalani/',
    icon: <FaLinkedin />,
    label: 'linkedin.com/in/himanshubalani',
    color: 'var(--color-linkedin)',
  },
  {
    href: 'https://twitter.com/himanshubalani5?ref=portfolio&utm_medium=website',
    icon: <FaXTwitter />,
    label: 'x.com/himanshubalani5',
    color: 'var(--color-xtwitter)',
  },
    {
    href: 'https://scholar.google.com/citations?hl=en&user=aQZbgg8AAAAJ',
    icon: <SiGooglescholar />,
    label: 'scholar.google.com/citations',
    color: 'var(--color-scholar)',
  },
  {
    href: 'https://discord.com/users/759807486831099928',
    icon: <SiDiscord />,
    label: 'discord.com/users/himanshubalani',
    color: 'var(--color-discord)',
  },
  {
    href: 'https://instagram.com/himanshubalani?ref=portfolio&utm_medium=website',
    icon: <FaInstagram />,
    label: 'instagram.com/himanshubalani',
    color: 'var(--color-instagram)',
  },
  {
    href: 'https://letterboxd.com/himanshubalani/films/',
    icon: <SiLetterboxd />,
    label: 'letterboxd.com/himanshubalani',
    color: 'var(--color-letterboxd)',
  },
];

export default function SocialsSection() {
  return (
    <section
      id="socials"
      className="page-section"
      style={{
        '--section-accent': 'var(--color-light-pink)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="section-shell" style={{ width: '100%' }}>
        <h2 className="section-header">socials</h2>

        <div
          style={{
            maxWidth: '540px',
            width: '100%',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
          }}
        >
          {SOCIALS.map((social) => (
            <SocialLinkButton key={social.label} {...social} />
          ))}
        </div>
      </div>
    </section>
  );
}