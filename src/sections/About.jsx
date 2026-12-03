import { Code2, GraduationCap, Layers, MapPin, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { personal } from '../data/personal';

const ICON_MAP = {
  graduation: GraduationCap,
  location: MapPin,
  code: Code2,
  layers: Layers,
};

export function About() {
  const { about } = personal;

  return (
    <section className="about-section" id="about">
      <div className="container">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} subtitle={about.subtitle} />

        <div className="about-layout">
          <Reveal className="about-text">
            <p className="about-lede">{about.lede}</p>
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className="about-card" delay={0.12} as="aside">
            <div className="about-card-photo">
              <img
                src={personal.images.about}
                alt={personal.displayName}
                width={personal.images.aboutWidth}
                height={personal.images.aboutHeight}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{personal.displayName}</h3>
                <span>{personal.role}</span>
              </div>
            </div>

            <ul className="about-card-list">
              {about.highlights.map((item) => {
                const Icon = ICON_MAP[item.icon] || Code2;
                return (
                  <li key={item.label}>
                    <span className="icon-box">
                      <Icon size={17} />
                    </span>
                    <div>
                      <span className="about-card-label">{item.label}</span>
                      <span className="about-card-value">{item.value}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Button variant="primary" href="#contact" className="about-card-cta">
              <Send size={16} />
              Discutons de votre projet
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
