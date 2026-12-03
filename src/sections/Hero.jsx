import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { personal } from '../data/personal';
import { useTypewriter } from '../hooks/useTypewriter';

export function Hero() {
  const typedText = useTypewriter(personal.typewriterPhrases);
  const [cvOpen, setCvOpen] = useState(false);
  const dropdownRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCvOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setCvOpen(false);
    };
    document.addEventListener('click', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    heroRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="hero" id="home" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="aurora" aria-hidden="true">
        <div className="aurora-blob a1" />
        <div className="aurora-blob a2" />
        <div className="aurora-blob a3" />
      </div>

      <div className="container hero-grid">
        <Reveal className="hero-text">
          <span className="badge">
            <span className="pulse-dot" />
            {personal.badge}
          </span>

          <p className="hero-hello">Bonjour, je suis</p>
          <h1 className="hero-name">{personal.fullName}</h1>
          <h2 className="hero-typewriter" aria-live="polite">
            <span>{typedText}</span>
            <span className="cursor" aria-hidden="true">|</span>
          </h2>
          <p className="hero-specialization">{personal.specialization}</p>
          <p className="hero-desc">{personal.heroSummary}</p>

          <div className="hero-actions">
            <Button variant="primary" href="#projects">
              <FolderGit2 size={18} />
              Découvrir mes projets
            </Button>

            <div className={`cv-dropdown ${cvOpen ? 'open' : ''}`} ref={dropdownRef}>
              <Button
                variant="outline"
                className="cv-dropdown-toggle"
                onClick={() => setCvOpen((prev) => !prev)}
                aria-expanded={cvOpen}
                aria-haspopup="menu"
              >
                <Download size={17} />
                Télécharger mon CV
                <ChevronDown size={15} className="cv-dropdown-arrow" />
              </Button>

              <div className="cv-dropdown-menu" role="menu">
                <a
                  href={personal.cv.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setCvOpen(false)}
                >
                  <ExternalLink size={16} />
                  Voir dans un nouvel onglet
                </a>
                <a
                  href={personal.cv.pdfUrl}
                  download={personal.cv.fileName}
                  role="menuitem"
                  onClick={() => setCvOpen(false)}
                >
                  <Download size={16} />
                  Télécharger le CV (PDF)
                </a>
              </div>
            </div>
          </div>

          <div className="hero-socials">
            {personal.socials.github && (
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil GitHub"
              >
                <GithubIcon size={19} />
              </a>
            )}
            {personal.socials.linkedin && (
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn"
              >
                <LinkedinIcon size={19} />
              </a>
            )}
            <a href={personal.socials.email} aria-label="Envoyer un email">
              <Mail size={19} />
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-image" delay={0.12}>
          <div className="hero-float-chip chip-1">
            <Code2 size={16} />
            <span>Full-Stack Web & Mobile</span>
          </div>

          <div className="avatar-ring">
            <img
              src={personal.images.avatar}
              alt={`Portrait professionnel de ${personal.displayName}`}
              width={personal.images.avatarWidth}
              height={personal.images.avatarHeight}
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="hero-float-chip chip-2">
            <GraduationCap size={16} />
            <span>L3 Informatique — Labé</span>
          </div>
        </Reveal>
      </div>

      <a href="#about" className="scroll-down" aria-label="Défiler vers la section À propos">
        <span>Scroll</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
}
