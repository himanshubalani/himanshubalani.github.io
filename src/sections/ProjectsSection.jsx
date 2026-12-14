"use client";

import { useEffect, useState } from "react";
import ProjectCard from '../components/ProjectCard';

const PROJECTS = [
  {
    projectName: 'ClerioGPT',
    projectDescription:
      'A ChatGPT-style assistant with multi-model conversations, streaming responses, authentication, saved conversation history, and web search powered by Tavily.',
    imagePath: '/images/cleriogpt.webp',
    projectLogo: '/images/clerio_logo.webp',
    projectLink:
      'https://gpt.askclerio.dev?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Next.js', 'TypeScript', 'AI SDK', 'OpenAI API', 'Tavily'],
    buttonText: 'Open ClerioGPT',
  },
  {
    projectName: 'Git AutoWiki',
    projectDescription:
      'A repository-aware AI assistant that indexes any GitHub codebase into a vector store and answers questions about it using RAG. The chat UI returns answers with sources, including file paths, line ranges, and code snippets.',
    imagePath: '/images/gitwikiogimage.webp',
    projectLogo: '/images/clerio_logo.webp',
    projectLink:
      'https://gitwiki.askclerio.dev?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Next.js', 'React', 'TypeScript', 'Express.js', 'Inngest', 'LangChain', 'OpenAI API', 'Pinecone'],
    buttonText: 'Open GitWiki',
  },
  {
    projectName: 'AskClerio',
    projectDescription:
      'An AI assistant for email and calendar management. It combines an inbox view with an AI chat sidebar that can discuss an open email, draft and forward replies, and take other email actions, always asking for your approval before sending. Integrates with Gmail and Google Calendar.',
    imagePath: '/images/clerio.webp',
    projectLogo: '/images/clerio_logo.webp',
    projectLink:
      'https://github.com/himanshubalani/askclerio?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Next.js', 'TypeScript', 'Gmail API', 'Google Calendar API', 'OpenAI API'],
    buttonText: 'View on GitHub',
  },
  {
    projectName: 'Clerio Notebook',
    projectDescription:
      'An AI research workspace for collecting, organizing, and analyzing information from your own sources. Answers include inline citations that deep-link to the exact passage in the source.',
    imagePath: '/images/clerionotebook.webp',
    projectLogo: '/images/clerio_logo.webp',
    projectLink:
      'https://github.com/himanshubalani/clerio_notebook?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Next.js', 'TypeScript', 'Streamdown', 'Text Fragments API'],
    buttonText: 'View on GitHub',
  },
  {
    projectName: 'ClerioCode',
    projectDescription:
      'An AI product-delivery platform that takes a feature request through an AI-generated PRD, an AI task breakdown on a Kanban board, code, and AI code review against the PRD, ending in a human-approved release.',
    imagePath: '/images/cleriocode.webp',
    projectLogo: '/images/clerio_logo.webp',
    projectLink:
      'https://github.com/himanshubalani/cleriocode?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Next.js', 'TypeScript', 'Tailwind', 'Clerk', 'Prisma', 'PostgreSQL', 'AI SDK'],
    buttonText: 'View on GitHub',
  },
  {
    projectName: 'combdir',
    projectDescription:
      'A PowerShell script that combines the files in a directory into a single file for uploading to AI tools. It skips dot-folders, supports folder skipping and per-folder file limits, has a diff mode, and outputs Markdown by default.',
    imagePath: '/images/combdir.webp',
    projectLogo: '/images/terminal.webp',
    projectLink:
      'https://github.com/himanshubalani/combdir?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['PowerShell', 'CLI', 'Markdown'],
    buttonText: 'View on GitHub',
  },
  {
    projectName: 'gogit',
    projectDescription: 'Windows CLI scripts to open git remote urls in browsers',
    imagePath: '/images/gogit.webp',
    projectLogo: '/images/gogit_logo.webp',
    projectLink:
      'https://github.com/himanshubalani/gogit?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['PowerShell', 'Git', 'CLI'],
    buttonText: 'View on GitHub',
  },
  {
    projectName: 'Technical Writing Portfolio',
    projectDescription: 'All my writing working for ToolJet',
    imagePath: '/images/technical_writing.webp',
    projectLink:
      'https://himanshubalani.com/tooljet?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Notion'],
    buttonText: 'Open in Notion',
  },
  {
    projectName: 'VEDAS',
    projectDescription:
      'A Flutter app built for distraction-free learning. It works on Android and iOS. Watch Ad-free Youtube Videos on topics you want to learn and read books in the app.',
    imagePath: '/images/vedas.webp',
    projectLogo: '/images/vedas_logo.webp',
    projectLink:
      'https://github.com/himanshubalani/vedas_flutter?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Flutter', 'Dart', 'Firebase', 'Postman', 'Rest APIs'],
    buttonText: 'View on GitHub',
  },
  {
    projectName: 'Tilted',
    projectDescription:
      'Internship Project for Stardust IT Solutions. A companion app for games that tracks game sessions and put you in a leaderboard with friends.',
    imagePath: '/images/tilted.png',
    projectLink:
      'https://www.figma.com/design/Lu0dPyIInrvLpVOEtNeUWH/Untitled?node-id=0%3A1&t=PPOsy6Qmz4kPUkf3-1',
    languages: ['Flutter', 'Dart', 'Postman', 'Rest APIs'],
    buttonText: 'View Figma Design',
  },
  {
    projectName: 'Figma Design Portfolio',
    projectDescription:
      'A design portfolio containing all the presentations, logos and other designs I have made in my college years.',
    imagePath: '/images/figma.png',
    projectLink:
      'https://www.figma.com/design/pXJzYIhRhaEgpSwTWWJUwJ/FIGMA-DESIGN-PORTFOLIO?node-id=0-1&t=SEmMpv3UIPOX52fu-0',
    languages: ['Figma', 'UI/UX'],
    buttonText: 'View Figma Design',
  },
  {
    projectName: 'Portfolio Website',
    projectDescription:
      "The website you are currently viewing. ;). It's responsive and optimized for web. Follows Accessibility standards.",
    imagePath: '/images/portfolio.png',
    projectLogo: '/favicon.webp',
    projectLink:
      'https://github.com/himanshubalani/himanshubalani.github.io?ref=portfolio&utm_medium=website&utm_source=himanshubalani.com',
    languages: ['Flutter', 'Dart', 'Figma', 'GitHub'],
    buttonText: 'View on GitHub',
  },
];

function getColumnCount(width) {
  if (width <= 600) return 1;
  if (width <= 900) return 2;
  return 3;
}

export default function ProjectsSection() {
  const [columnCount, setColumnCount] = useState(2);

  useEffect(() => {
    const update = () => setColumnCount(getColumnCount(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Deal projects into columns in order: 1 -> col 1, 2 -> col 2, 3 -> col 3, 4 -> col 1...
  const columns = Array.from(
    { length: columnCount },
    () => []
  );
  PROJECTS.forEach((project, i) => {
    columns[i % columnCount].push(project);
  });

  return (
    <section
  id="projects"
  className="page-section"
  style={{ '--section-accent': 'var(--color-light-peach)' }}
>
      <style>{`
.projects-grid {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
}

.projects-column {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1 1 0;
  min-width: 0;
}

.projects-more {
  margin-top: 2.5rem;
  text-align: center;
  font-family: 'Quicksand', sans-serif;
  font-weight: 700;
  font-size: clamp(1.15rem, 2vw, 1.5rem);
  color: var(--color-black);
}

[data-theme="dark"] .projects-more {
  color: var(--color-light-peach);
}
`}</style>

      <div className="section-shell">
        <h2 className="section-header">projects</h2>

        <div>
          <div className="projects-grid">
            {columns.map((column, colIndex) => (
              <div className="projects-column" key={colIndex}>
                {column.map((project) => (
                  <ProjectCard key={project.projectName} {...project} />
                ))}
              </div>
            ))}
          </div>

          <p className="projects-more">more on the way....</p>
        </div>
      </div>
    </section>
  );
}