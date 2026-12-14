import BottomBar from './components/BottomBar';
import Navbar from './components/Navbar';
import PillsBackground from './components/PillsBackground';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useSectionObserver } from './hooks/useSectionObserver';
import { useTheme } from './hooks/useTheme';
import AboutSection from './sections/AboutSection';
import HomeSection from './sections/HomeSection';
import ProjectsSection from './sections/ProjectsSection';
import SocialsSection from './sections/SocialsSection';

const SECTION_IDS = ['home', 'about', 'projects', 'socials'];

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const activeSection = useSectionObserver(SECTION_IDS);
  useKeyboardShortcuts();

  return (
    <>
      <PillsBackground activeSection={activeSection} />

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HomeSection isDark={isDark} />
        <AboutSection />
        <ProjectsSection />
        <SocialsSection />
      </main>

      <BottomBar />
    </>
  );
}