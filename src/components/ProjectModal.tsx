import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <div className="project-category" style={{ marginBottom: 14 }}>
          {project.category}
        </div>

        <h3
          id="modal-project-title"
          style={{ fontSize: '1.65rem', marginBottom: 8 }}
        >
          {project.title}
        </h3>
        <p style={{ color: '#00C47D', fontSize: '0.95rem', marginBottom: 16 }}>
          {project.tagline}
        </p>
        <p style={{ color: '#A1A1AA', lineHeight: 1.7 }}>{project.description}</p>

        <h4 style={{ marginTop: 24, fontSize: '0.95rem', color: '#FFFFFF' }}>
          Key Engineering Highlights
        </h4>
        <ul className="modal-list">
          {project.highlights.map((item) => (
            <li key={item}>
              <CheckCircle2 size={16} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="project-tags">
          {project.tech.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
