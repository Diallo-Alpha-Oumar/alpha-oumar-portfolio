import { useState } from 'react';
import { Compass } from 'lucide-react';
import { Button } from '../components/Button';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { Reveal } from '../components/Reveal';
import { complementaryProject, projectFilters, projects } from '../data/projects';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const availableFilters = projectFilters.filter(
    (filter) => filter.id === 'all' || projects.some((p) => p.filterGroup === filter.id)
  );

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <Reveal>
          <span className="eyebrow">
            <span className="dash" />
            03. Projets
          </span>

          <div className="projects-header">
            <div>
              <h2 className="section-title">Applications métier & réalisations</h2>
              <p className="section-subtitle">
                Des solutions pensées de l’architecture backend jusqu’à l’interface utilisateur pour
                répondre à des besoins réels.
              </p>
            </div>

            {availableFilters.length > 2 && (
              <div className="project-filters" role="tablist" aria-label="Filtrer les projets">
                {availableFilters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === filter.id}
                    className={`filter-pill ${activeFilter === filter.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={filteredProjects.length % 2 === 1 && index === 0}
              delay={Math.min(index * 0.08, 0.24)}
              onOpenDetails={setSelectedProject}
            />
          ))}
        </div>

        <Reveal className="complementary-project" delay={0.15}>
          <div className="complementary-info">
            <span className="complementary-badge">
              <Compass size={14} />
              {complementaryProject.status} • {complementaryProject.category}
            </span>
            <h3>{complementaryProject.title}</h3>
            <p>{complementaryProject.description}</p>
            <p className="complementary-note">{complementaryProject.note}</p>
          </div>
          <Button variant="outline" size="sm" href="#contact">
            Échanger sur cette vision
          </Button>
        </Reveal>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
