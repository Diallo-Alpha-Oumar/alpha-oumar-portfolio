import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { Button } from './Button';
import { GithubIcon } from './SocialIcons';

export function ProjectModal({ project, onClose }) {
  const [failedSrc, setFailedSrc] = useState('');

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasValidImage = Boolean(project.image) && failedSrc !== project.image;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Fermer la fiche projet"
        >
          <X size={18} />
        </button>

        {hasValidImage && (
          <div className="modal-preview">
            <img
              src={project.image}
              alt={`Aperçu complet de ${project.title}`}
              width={project.imageWidth || 500}
              height={project.imageHeight || 345}
              decoding="async"
              onError={() => setFailedSrc(project.image)}
            />
          </div>
        )}

        <header className="modal-header">
          <span className="modal-category">{project.category}</span>
          <h3 id="project-modal-title">{project.title}</h3>
          <p className="modal-status">Statut : {project.status}</p>
        </header>

        <div className="modal-grid">
          <div className="modal-block">
            <h4>Contexte</h4>
            <p>{project.details.context}</p>
          </div>

          <div className="modal-block">
            <h4>Problème</h4>
            <p>{project.details.problem}</p>
          </div>

          <div className="modal-block">
            <h4>Solution proposée</h4>
            <p>{project.details.solution}</p>
          </div>

          <div className="modal-block">
            <h4>Architecture technique</h4>
            <p>{project.details.architecture}</p>
          </div>

          <div className="modal-block full">
            <h4>Fonctionnalités clés</h4>
            <ul className="modal-features">
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={15} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <div className="project-tags" style={{ marginBottom: 0 }}>
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            {project.githubUrl && (
              <Button
                variant="outline"
                size="sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={15} />
                GitHub
              </Button>
            )}
            {project.demoUrl && (
              <Button
                variant="primary"
                size="sm"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ArrowUpRight size={15} />
                Voir la démo
              </Button>
            )}
            <Button variant="outline" size="sm" href="#contact" onClick={onClose}>
              Discuter de ce projet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
