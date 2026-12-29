const TECH_LOGOS = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#009E66" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="#009E66" />
        <path d="M7.5 10.5h5M10 10.5v6.5" />
        <path d="M16.5 11.5c-.5-.6-1.3-.8-2-.5-.8.3-1.1 1.2-.5 1.9.4.5 1.3.7 2 1.1.8.4 1.1 1.3.6 2.1-.6.8-1.8 1-2.7.4" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#FFFFFF" strokeWidth="1.7" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="#009E66" />
        <path d="M10.5 10.5v4.8c0 1-.6 1.7-1.6 1.7-.7 0-1.2-.3-1.5-.8" />
        <path d="M16.5 11.5c-.5-.6-1.3-.8-2-.5-.8.3-1.1 1.2-.5 1.9.4.5 1.3.7 2 1.1.8.4 1.1 1.3.6 2.1-.6.8-1.8 1-2.7.4" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" />
        <path d="M9.5 14.5v-5l5 5v-5" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Python',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <path d="M12 3c-3 0-4 1.3-4 3v2h5v1H6.5C4.5 9 3 10.4 3 13s1.5 4 3.5 4H8v-2c0-1.8 1.4-3 3.2-3h3.6c1.5 0 2.7-1.2 2.7-2.7V6c0-1.7-1.3-3-5.5-3Z" />
        <path d="M12 21c3 0 4-1.3 4-3v-2h-5v-1h6.5c2 0 3.5-1.4 3.5-4s-1.5-4-3.5-4H16v2c0 1.8-1.4 3-3.2 3H9.2C7.7 12 6.5 13.2 6.5 14.7V18c0 1.7 1.3 3 5.5 3Z" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Local LLMs & AI',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        <circle cx="12" cy="12" r="4" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'AI Agents',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <rect x="4" y="7" width="16" height="12" rx="3" />
        <path d="M12 3v4M9 12h.01M15 12h.01M9.5 15.5h5" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Mobile Apps',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'WebRTC',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <path d="M15 10l5-3v10l-5-3v-4Z" stroke="#FFFFFF" />
        <rect x="3" y="7" width="12" height="10" rx="2" />
      </svg>
    ),
  },
  {
    name: 'E2EE Security',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
        <path d="M9.5 12.2 11.2 14l3.5-3.8" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Vite',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <path d="M21 5 12 20 3 5l9 3 9-3Z" />
        <path d="M13 4 9.5 12h4L11 18" stroke="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'Git & GitHub',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#009E66" strokeWidth="1.7" aria-hidden="true">
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="8" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <path d="M6 8.2v7.6M18 10.2c0 3.5-3 4.8-12 5.6" stroke="#FFFFFF" />
      </svg>
    ),
  },
];

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Tools, frameworks &amp; <span className="text-accent">AI stack</span>.
          </h2>
          <p className="section-subtitle">
            Hands-on experience integrating AI models, building full-stack web
            systems, and shipping mobile applications.
          </p>
        </div>

        <div className="tech-logos-wrap" aria-label="Tech stack logos">
          {TECH_LOGOS.map((tech) => (
            <div key={tech.name} className="tech-logo-item">
              <div className="tech-logo-icon">{tech.icon}</div>
              <span className="tech-logo-name">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
