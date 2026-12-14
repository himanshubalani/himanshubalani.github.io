import './LanguageBox.css';

const COLOR_MAP = {
  Python: '#FFE873',
  Dart: '#1CDAC5',
  HTML: '#95BAF0',
  CSS: '#E76F51',
  'Express.js': '#2CBF29',
  'Google Cloud': '#EA4335',
  Firebase: '#F6820D',
  'Adobe Illustrator': '#F8A829',
  Git: '#FA5E3C',
  'Rest APIs': '#EA37AD',
  Flutter: '#F2F2F2',
  Figma: '#A259FF',
  Markdown: '#99C1DD',
  JavaScript: '#E9D44D',
  Java: '#007396',
  'C++': '#00599C',
  'Visual Studio Code': '#007ACC',
  'Android Studio': '#3DDC84',
  Postman: '#EF5B25',
  MongoDB: '#13AA52',
  GitHub: '#E2E2E2',
  'UI/UX': '#F7DEDE',
  PowerShell: '#0374B7',
  CLI: '#99999A',
  'Designing ᵈ': '#EDD590',
  'Coding ᶜ': '#A8ED90',
  Engineering: '#ED90A8',
  'Photo Album': '#BFD5F1',
  'Next.js': '#EDEDED',
  TypeScript: '#3178C6',
  React: '#61DAFB',
  Tailwind: '#38BDF8',
  'Tailwind CSS': '#38BDF8',
  'AI SDK': '#B8B8C7',
  'Vercel AI SDK': '#B8B8C7',
  'OpenAI API': '#10A37F',
  Tavily: '#468BFF',
  'Gmail API': '#C5221F',
  'Google Calendar API': '#4285F4',
  Streamdown: '#F4A261',
  'Text Fragments API': '#FFD166',
  Clerk: '#6C47FF',
  Prisma: '#7C8DB5',
  PostgreSQL: '#336791',
  Inngest: '#B5A6FF',
  LangChain: '#3E8E7E',
  Pinecone: '#5B7CFA',
  'Node.js': '#68A063',
  RAG: '#F59E0B',
  OpenRouter: '#6366F1',
  'Transformers.js': '#FF9D00',
  'Socket.IO': '#D1D5DB',
  Redis: '#DC382D',
  Vercel: '#D4D4D8',
  'Technical Writing': '#C7F0D8',
  SEO: '#FFB4A2',
};

export default function LanguageBox({
  text,
  href,
  fontSize = '0.9rem',
  variant = 'bold',
}) {
  const itemColor = COLOR_MAP[text] || '#9E9E9E';
  const Tag = href ? 'a' : 'span';

  return (
    <Tag
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      className={`lang-box ${variant === 'subtle' ? 'lang-box--subtle' : ''}`}
      style={{
        '--lang-color': itemColor,
        fontSize,
      }}
    >
      {text}
    </Tag>
  );
}