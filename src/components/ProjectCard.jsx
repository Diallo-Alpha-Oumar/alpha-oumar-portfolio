import { useState } from 'react';
import { ArrowUpRight, Eye, Layers } from 'lucide-react';
import { Button } from './Button';
import { Reveal } from './Reveal';
import { GithubIcon } from './SocialIcons';

export function ProjectCard({ project, delay = 0, featured = false, onOpenDetails }) {
  const [imageError, setImageError] = useState(false);
  const hasValidImage = Boolean(project.image) && !imageError;

  return (
    <Reveal
      as="article"
      className={`project-card ${featured ? 'project-card--featured' : ''}`.trim()}
      delay={delay}
    >
      <div className="project-image">
        {hasValidImage ? (
          <img
            src={project.image}
            alt={`Interface du projet ${project.title}`}
            width={project.imageWidth || 500}
            height={project.imageHeight || 345}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-preview-fallback">
            <div className="project-preview-icon">
              <Layers size={26} />
            </div>
            <span className="project-preview-title">{project.title}</span>
            <span className="project-preview-note">Aperçu indisponible</span>
          </div>
        )}

        {(project.demoUrl || project.githubUrl) && (
          <div className="project-overlay">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Voir la démonstration de ${project.title}`}
              >
                <ArrowUpRight size={17} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Code source de ${project.title} sur GitHub`}
              >
                <GithubIcon size={17} />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="project-body">
        <div className="project-meta-row">
          <span className="project-category-pill">{project.category}</span>
          <span className="project-status">{project.status}</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>

        <div className="project-tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-actions">
          <Button
            variant="primary"
            size="sm"
            className="btn-details"
            onClick={() => onOpenDetails(project)}
          >
            <Eye size={15} />
            Détails du projet
          </Button>

          {project.githubUrl && (
            <Button
              variant="outline"
              size="sm"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={15} />
              Code
            </Button>
          )}

          {project.demoUrl && (
            <Button
              variant="outline"
              size="sm"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowUpRight size={15} />
              Démo
            </Button>
          )}
        </div>
      </div>
    </Reveal>
  );
}
