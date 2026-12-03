import { Briefcase, CheckCircle2, Languages } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { experienceList } from '../data/experiences';
import { personal } from '../data/personal';
import { Education } from './Education';

export function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow="04. Parcours"
          title="Formation, expériences & langues"
          subtitle="Mon cursus académique, mes expériences de terrain et les langues que j'utilise au quotidien."
        />

        <div className="journey-grid">
          <Education />

          <div>
            <h3 className="journey-column-title">
              <span className="icon-box">
                <Briefcase size={18} />
              </span>
              Expériences de terrain
            </h3>

            <div className="journey-stack">
              {experienceList.map((exp, index) => (
                <Reveal className="journey-card" key={exp.id} delay={0.08 * index}>
                  <div className="journey-card-top">
                    <h4>{exp.title}</h4>
                  </div>
                  <p className="journey-place">{exp.context}</p>
                  <ul className="journey-list">
                    {exp.responsibilities.map((task) => (
                      <li key={task}>
                        <CheckCircle2 size={15} />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="languages-card-section" delay={0.1}>
          <h3 className="journey-column-title">
            <span className="icon-box">
              <Languages size={18} />
            </span>
            Langues
          </h3>

          <div className="languages-grid">
            {personal.spokenLanguages.map((lang) => (
              <div className="language-item" key={lang.name}>
                <div className="language-item-head">
                  <strong>{lang.name}</strong>
                  <span className="language-item-level">{lang.level}</span>
                </div>
                <p>{lang.note}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
