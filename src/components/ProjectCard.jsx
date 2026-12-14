import LanguageBox from './LanguageBox';

export default function ProjectCard({
  projectName,
  projectDescription,
  imagePath,
  projectLink,
  languages,
  buttonText,
  projectLogo,
}) {
  return (
    <article className="project-card">
      <style>{`
        .project-card {
          background: var(--surface);
          border: 3px solid var(--pc-border, var(--color-black));
          border-radius: 18px;
          box-shadow: 4px 4px 0 var(--pc-border, var(--color-black));
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        [data-theme="dark"] .project-card {
          box-shadow: none;
          --pc-border: var(--color-light-peach);
          color: var(--color-light-peach);
          border: 3px solid var(--color-light-peach);
        }
        .project-cover {
          width: 100%;
          height: 170px;
          object-fit: cover;
          display: block;
        }
        .project-title-bar {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 0.85rem;
          border-top: 2px solid var(--pc-border, var(--color-black));
          border-bottom: 2px solid var(--pc-border, var(--color-black));
          font-size: 1.25rem;
          font-weight: 700;
        }
        .project-logo {
          width: 30px;
          height: 30px;
          object-fit: contain;
        }
        .project-desc {
          padding: 0.75rem 0.85rem;
          border-bottom: 2px solid var(--pc-border, var(--color-black));
          font-size: 0.92rem;
          line-height: 1.45;
          text-align: left;
        }
        .project-stack {
          padding: 0.75rem 0.85rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          flex: 1;
        }
        .project-cta {
          margin: 0 0.75rem 0.75rem;
          padding: 0.6rem;
          border-radius: 12px;
          border: 2.5px solid var(--pc-border, var(--color-black));
          box-shadow: 3px 3px 0 var(--pc-border, var(--color-black));
          text-align: center;
          font-weight: 700;
          font-size: 0.95rem;
          display: block;
          background: var(--color-light-peach);
          color: var(--color-black);
        }
        [data-theme="dark"] .project-cta {
          background: var(--surface);
          color: var(--color-light-peach);
        }
      `}</style>

      <img src={imagePath} alt={projectName} className="project-cover" loading="lazy" />

      <div className="project-title-bar">
        {projectLogo && <img src={projectLogo} alt="" className="project-logo" />}
        <span>{projectName}</span>
      </div>

      <p className="project-desc">{projectDescription}</p>

      <div className="project-stack">
        <span style={{ fontWeight: 700, fontSize: '0.88rem', marginRight: '0.2rem' }}>
          made using:
        </span>
        {languages.map((lang) => (
          <LanguageBox key={lang} text={lang} fontSize="0.85rem" variant="subtle" />
        ))}
      </div>

      <a
        href={projectLink}
        target="_blank"
        rel="noopener noreferrer"
        className="project-cta hover-lift"
      >
        {buttonText}
      </a>
    </article>
  );
}