import { GraduationCap } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { educationList } from '../data/experiences';

export function Education() {
  return (
    <div>
      <h3 className="journey-column-title">
        <span className="icon-box">
          <GraduationCap size={18} />
        </span>
        Formation
      </h3>

      <div className="journey-stack">
        {educationList.map((edu, index) => (
          <Reveal className="journey-card" key={edu.id} delay={0.08 * index}>
            <div className="journey-card-top">
              <h4>{edu.title}</h4>
              <span className="journey-period">{edu.period}</span>
            </div>
            <p className="journey-place">{edu.institution}</p>
            <p>{edu.description}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
