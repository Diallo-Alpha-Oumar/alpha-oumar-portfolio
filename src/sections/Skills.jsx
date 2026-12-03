import { Code2, Database, Layout, Server, Smartphone, Terminal, Wrench } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SkillCard } from '../components/SkillCard';
import { programmingLanguages, skillCategories } from '../data/skills';
import { useInView } from '../hooks/useInView';

const CATEGORY_ICONS = {
  layout: Layout,
  server: Server,
  smartphone: Smartphone,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  const [barsRef, barsVisible] = useInView({ threshold: 0.25 });

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="02. Compétences"
          title="Compétences techniques"
          subtitle="Langages de programmation, frameworks, bases de données et outils que je mobilise pour bâtir des applications complètes."
        />

        <div className="skills-top-grid">
          <Reveal className="skill-card">
            <div ref={barsRef}>
              <h3 className="skills-col-title">
                <span className="icon-box">
                  <Terminal size={18} />
                </span>
                Langages de programmation
              </h3>

              {programmingLanguages.map((lang) => (
                <div className="skill-bar" key={lang.id}>
                  <div className="skill-info">
                    <span className="skill-info-name">
                      <Code2 size={15} />
                      {lang.name}
                    </span>
                    <span className="skill-percent">{lang.level}%</span>
                  </div>
                  <div
                    className="skill-track"
                    role="progressbar"
                    aria-valuenow={lang.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Niveau estimé en ${lang.name}`}
                  >
                    <div
                      className="skill-fill"
                      style={{ width: barsVisible ? `${lang.level}%` : '0%' }}
                    />
                  </div>
                  <p className="skill-context">{lang.context}</p>
                </div>
              ))}

              <p className="skills-note">
                Indicateurs personnels modifiables dans <code>src/data/skills.js</code> — ils
                reflètent ma pratique actuelle et non des résultats de tests officiels.
              </p>
            </div>
          </Reveal>

          <div className="skills-categories-grid">
            {skillCategories.map((category, index) => (
              <SkillCard
                key={category.id}
                title={category.title}
                icon={CATEGORY_ICONS[category.icon] || Wrench}
                items={category.items}
                delay={0.07 * (index + 1)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
