import { projects } from '../data/projects';

function ProjectIcon({ type }) {
  if (type === 'window') {
    return (
      <svg
        className="project-card__icon"
        viewBox="0 0 64 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="6" y="8" width="52" height="32" rx="2" />
        <line x1="6" y1="16" x2="58" y2="16" />
        <path d="M16 32 L26 24 L35 29 L48 21" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'nodes') {
    return (
      <svg
        className="project-card__icon"
        viewBox="0 0 64 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <rect x="20" y="14" width="24" height="20" rx="2" />
        <circle cx="32" cy="24" r="5" />
        <line x1="12" y1="24" x2="20" y2="24" />
        <line x1="44" y1="24" x2="52" y2="24" />
        <line x1="32" y1="6" x2="32" y2="14" />
        <line x1="32" y1="34" x2="32" y2="42" />
      </svg>
    );
  }

  return (
    <svg
      className="project-card__icon"
      viewBox="0 0 64 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <ellipse cx="32" cy="14" rx="18" ry="6" />
      <path d="M14 14v20c0 3.3 8.1 6 18 6s18-2.7 18-6V14" />
      <path d="M14 24c0 3.3 8.1 6 18 6s18-2.7 18-6" />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-header">
          <p className="mono-label">01 / Projetos</p>
          <h2 className="section-title">Projetos selecionados</h2>
          <p className="section-subtitle">
            Projetos acadêmicos e pessoais em organização para publicação.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__media">
                <ProjectIcon type={project.icon} />
                <span className="project-card__fig">
                  {project.figure} / {project.status}
                </span>
              </div>

              <div className="project-card__body">
                <p className="project-card__category">
                  {project.index} / {project.category}
                </p>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>
                {project.stack.length > 0 && (
                  <p className="project-card__tech">
                    {project.stack.join(' · ')}
                  </p>
                )}
                <div className="project-card__footer">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__link"
                    >
                      Ver projeto <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span>{project.status}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
