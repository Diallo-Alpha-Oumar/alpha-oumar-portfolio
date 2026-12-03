import { useEffect, useState } from 'react';

export function useTypewriter(phrases, { typingSpeed = 75, deletingSpeed = 38, pauseMs = 1800 } = {}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!phrases?.length || reducedMotion) return;

    const currentPhrase = phrases[phraseIndex];
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = pauseMs;
    } else if (isDeleting && charIndex === 0) {
      delay = 400;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phrases, phraseIndex, charIndex, isDeleting, typingSpeed, deletingSpeed, pauseMs, reducedMotion]);

  if (!phrases?.length) return '';
  if (reducedMotion) return phrases[0];

  return phrases[phraseIndex].substring(0, charIndex);
}
