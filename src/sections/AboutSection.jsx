import { FaCompactDisc , FaReadme} from 'react-icons/fa';
import { SiNotion, SiOrcid, SiSessionize } from 'react-icons/si';
import BioPill from '../components/BioPill';
import LinkCard from '../components/LinkCard';
import NeoBrutalBox from '../components/NeoBrutalBox';
import NeoBrutalButton from '../components/NeoBrutalButton';
import SkillsBento from '../components/SkillsBento';
import SocialLinkButton from '../components/SocialLinkButton';
import WorkTimeline from '../components/WorkTimeline';
import YtClips from '../components/YtClips';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="page-section"
      style={{ '--section-accent': 'var(--color-sky-blue)' }}
    >
      <div className="section-shell">
        <h2 className="section-header">about</h2>

        <div className="about-content">
          {/* Row 1: Bio + Polaroid Profile */}
          <div className="about-top-row">
            <NeoBrutalBox headerText="about me" headerColor="#FF5252">
              <p className="about-bio">
                I&apos;m Himanshu. I build AI tools and write about tech, from India.
                Currently doing an MTech in AI/ML at RBU and building{' '}
                <BioPill
                  href="https://gpt.askclerio.dev?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com"
                  color="var(--color-light-lavender)"
                >
                  Clerio
                </BioPill>
                {' '} an AI productivity suite. I have a blog called {' '}
                <BioPill
                  href="https://blog.himanshubalani.com?utm_source=portfolio"
                  color="var(--color-pale-yellow)"
                >
                  Hertz by Himanshu
                </BioPill>{' '}
                where I share what I learn. Previously wrote technical content for{' '}
                <BioPill
                  href="https://himanshubalani.com/tooljet?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com"
                  color="var(--color-tooljet-blue)"
                >
                  ToolJet
                </BioPill>
                {' '}. I'm looking for{' '}
                <BioPill href="#socials" color="var(--color-light-lime)">
                  research internships for summer 2027
                </BioPill>
                {' '}. I love communities and I&apos;ve been a{' '}
                <BioPill
                  href="https://sessionize.com/himanshubalani/?ref=portfolio&utm_medium=website"
                  color="var(--color-light-pink)"
                >
                  speaker 4 times
                </BioPill>
                .{' '} Somethings I enjoy:{' '}, astronomy, physics,
                <BioPill href="https://www.himanshubalani.com/collections/" color="var(--color-collections)">
                  technical books, Youtube, movies
                </BioPill> 
                {' '}and figuring out how things work under the hood.
              </p>
            </NeoBrutalBox>

            <div className="profile-col">
              <div className="polaroid-frame">
                <img src="/images/profileimage3.webp" alt="Himanshu Balani" />
              </div>
              <NeoBrutalButton
                text="let's chat"
                href="#socials"
                color="var(--color-light-pink)"
              />
            </div>
          </div>

          {/* Row 2: Skills + Links + Album | Work Experience */}
          <div className="about-mid-row">
            <div className="about-left-stack">
              <SkillsBento />

              <div className="other-links-wrap">
                <SocialLinkButton
                  href="https://himanshubalani.notion.site/187decd95c4c4197ad2cd8053cb85b80?v=ee7f6c0db0044487964238ffc2589b29&ref=portfolio&utm_medium=website"
                  icon={<SiNotion />}
                  label="list of events"
                  color="var(--color-black)"
                />
                <SocialLinkButton
                  href="https://himanshubalani.com/collections"
                  icon={<FaReadme />}
                  label="collections"
                  color="var(--color-mint-green)"
                />
                <SocialLinkButton
                  href="https://doi.org/10.1063/5.0234110?ref=portfolio&utm_medium=website"
                  icon={<SiOrcid />}
                  label="published paper on LLMs"
                  color="var(--color-orchid)"
                />
              </div>

              <LinkCard
                href="https://album.himanshubalani.com?utm_source=portfolio"
                imageUrl="https://qjvybcivwgqrmexvyzuq.supabase.co/storage/v1/object/public/gallery/thumbnails/user_sole_owner/thumbnail_2025-11-28T10-54-57.881374Z_108446.webp"
                icon={<FaCompactDisc />}
                label="photo album"
                frameColor="var(--color-cream-peach)"
                buttonColor="var(--color-pale-aqua)"
                wide
              />
            </div>

            <NeoBrutalBox headerText="work experience" headerColor="#536DFE">
              <WorkTimeline />
            </NeoBrutalBox>
          </div>

          {/* Row 3: Talks + Live Music & YouTube Clips */}
          <div className="about-bottom-row">
            <LinkCard
              href="https://sessionize.com/himanshubalani/?ref=portfolio&utm_medium=website"
              imageUrl="https://raw.githubusercontent.com/himanshubalani/himanshubalani.github.io/refs/heads/main/assets/assets/images/talksimage.webp"
              icon={<SiSessionize />}
              label="talks"
              frameColor="var(--color-offwhite)"
              buttonColor="var(--color-sessionize)"
            />

            <YtClips />
          </div>
        </div>
      </div>
    </section>
  );
}