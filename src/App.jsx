import { useMemo } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ParticlesCanvas } from './components/ParticlesCanvas';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  const sectionIds = useMemo(
    () => ['home', 'about', 'skills', 'projects', 'experience', 'contact'],
    []
  );
  const { activeId, isScrolled, scrollProgress } = useScrollSpy(sectionIds);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <ParticlesCanvas theme={theme} />

      <Navbar
        activeId={activeId}
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
      <BackToTop visible={isScrolled} />
    </div>
  );
}
