import { Mail } from 'lucide-react';
import { personal } from '../data/personal';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#home" className="logo">
            A<span>O</span>D
          </a>
          <p className="footer-tagline">{personal.footer.quote}</p>
        </div>

        <div className="footer-socials">
          {personal.socials.github && (
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
          )}
          {personal.socials.linkedin && (
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
          )}
          <a href={personal.socials.email} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          Conçu et développé par <strong>{personal.displayName}</strong>
        </p>
        <p className="footer-year">
          &copy; {currentYear} {personal.displayName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
