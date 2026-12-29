import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

const MOBILE_BREAKPOINT_QUERY = '(max-width: 960px)';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia(MOBILE_BREAKPOINT_QUERY).matches
      : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setIsDesktop(!event.matches);
    };

    setIsDesktop(!mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const defaultCount = isDesktop ? 2 : 1;
  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, defaultCount);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Projects built across{' '}
            <span className="text-accent">AI, Web, Mobile &amp; Security</span>.
          </h2>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <article
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${project.title}`}
            >
              <div>
                <div className="project-top">
                  <div className="project-meta">
                    <span className="project-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <span className="project-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.tagline}</p>
              </div>

              <div className="project-tech-line">
                {project.tech.slice(0, 3).join(' · ')}
              </div>
            </article>
          ))}
        </div>

        {PROJECTS.length > defaultCount && (
          <div className="projects-toggle-wrap">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Show Less' : 'Show All Projects'}
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
