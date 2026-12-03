import { ArrowUp } from 'lucide-react';

export function BackToTop({ visible }) {
  return (
    <a
      href="#home"
      className={`back-to-top ${visible ? 'show' : ''}`}
      aria-label="Retour en haut"
    >
      <ArrowUp size={20} />
    </a>
  );
}
