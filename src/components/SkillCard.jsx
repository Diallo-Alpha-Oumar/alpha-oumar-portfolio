import { Reveal } from './Reveal';

export function SkillCard({ title, icon: Icon, items, delay = 0 }) {
  return (
    <Reveal className="skill-card skill-category-card" delay={delay}>
      <h3 className="skills-col-title">
        <span className="icon-box">
          <Icon size={18} />
        </span>
        {title}
      </h3>

      <div className="tools-pills">
        {items.map((item) => (
          <span className="tool-pill" key={item}>
            {item}
          </span>
        ))}
      </div>
    </Reveal>
  );
}
