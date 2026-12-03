import { useInView } from '../hooks/useInView';

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <Tag
      ref={ref}
      className={`fade-in ${isInView ? 'visible' : ''} ${className}`.trim()}
      style={{ '--d': `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
