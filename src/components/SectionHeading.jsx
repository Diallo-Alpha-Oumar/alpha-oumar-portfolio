import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal>
      <span className="eyebrow">
        <span className="dash" />
        {eyebrow}
      </span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
