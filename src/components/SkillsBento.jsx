import BoxCircles from './BoxCircles';
import LanguageBox from './LanguageBox';

const SKILL_GROUPS = [
  { title: 'languages', items: ['Python', 'TypeScript', 'JavaScript', 'Dart', 'HTML', 'CSS', 'C++'] },
  { title: 'frameworks', items: ['Next.js', 'React', 'Flutter', 'Express.js', 'Tailwind CSS', 'Node.js'] },
  { title: 'ai & llm', items: ['RAG', 'LangChain', 'OpenAI API', 'Pinecone', 'Vercel AI SDK', 'OpenRouter', 'Transformers.js'] },
  { title: 'backend & cloud', items: ['Inngest', 'Socket.IO', 'Redis', 'Firebase', 'Google Cloud', 'Vercel'] },
  { title: 'design tools', items: ['Figma', 'Adobe Illustrator'] },
  { title: 'other', items: ['Git', 'Rest APIs', 'Markdown', 'Technical Writing', 'SEO'] },
];

export default function SkillsBento() {
  return (
    <div className="skills-bento">
      <style>{`
        .skills-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 1rem;
          background: #FFFF00;
          color: var(--color-black);
          border: 3px solid var(--color-black);
          border-bottom: none;
          border-radius: 18px 18px 0 0;
          box-shadow: 5px 0px 0 var(--color-black);
          font-weight: 700;
          font-size: 1.15rem;
        }
        .skills-body {
          border-radius: 0 18px 18px 18px;
          box-shadow: 5px 5px 0 var(--color-black);
          overflow: hidden;
          border: 3px solid var(--color-black);
          border-top-width: 3px;
        }
        .skills-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.6rem 0.9rem;
          background: var(--color-white);
          border-bottom: 2px solid var(--color-black);
        }
        .skills-row:last-child { border-bottom: none; }
        .skills-chips {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 0.4rem;
        }
        [data-theme="dark"] .skills-tab {
          background: var(--color-black);
          color: var(--color-mango-yellow);
          border-color: var(--color-mango-yellow);
          box-shadow: 5px 5px 0 var(--color-mango-yellow);
          --circle-border: var(--color-mango-yellow);
        }
        [data-theme="dark"] .skills-body {
          border-color: var(--color-mango-yellow);
          box-shadow: 5px 5px 0 var(--color-mango-yellow);
        }
        [data-theme="dark"] .skills-row {
          background: var(--color-black);
          color: var(--color-mango-yellow);
          border-color: var(--color-mango-yellow);
        }

        
      `}</style>

      <div className="skills-tab">
        <span>skills</span>
        <BoxCircles count={1} color="var(--color-mango-yellow)" hoverEnabled />
      </div>

      <div className="skills-body">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="skills-row">
            <span style={{ fontWeight: 600, flexShrink: 0 }}>{group.title}</span>
            <div className="skills-chips">
              {group.items.map((item) => (
                <LanguageBox key={item} text={item} fontSize="0.85rem" variant="subtle" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}