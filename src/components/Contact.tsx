import { MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function EmailLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="3" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M3 6.5 12 13l9-6.5" stroke="#009E66" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

function LinkedinLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="#009E66" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="#009E66" />
    </svg>
  );
}

const SOCIAL_ITEMS = [
  {
    name: 'Email',
    href: `mailto:${PROFILE.email}`,
    icon: <EmailLogo />,
    external: false,
  },
  {
    name: 'GitHub',
    href: PROFILE.github,
    icon: <GithubLogo />,
    external: true,
  },
  {
    name: 'LinkedIn',
    href: PROFILE.linkedin,
    icon: <LinkedinLogo />,
    external: true,
  },
  {
    name: 'Instagram',
    href: PROFILE.instagram,
    icon: <InstagramLogo />,
    external: true,
  },
];

export function Contact() {
  const trainItems = [...SOCIAL_ITEMS, ...SOCIAL_ITEMS, ...SOCIAL_ITEMS];

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-box">
          <div>
            <h2 className="section-title" style={{ marginBottom: 14 }}>
              Let&apos;s build something{' '}
              <span className="text-accent">impactful</span>.
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 24 }}>
              I&apos;m currently in my final year of B.Tech CSE and actively open to
              Software Engineer, AI Full-Stack Developer, and Mobile App
              Engineering opportunities or collaborations.
            </p>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: '#A1A1AA',
                fontSize: '0.9rem',
              }}
            >
              <MapPin size={16} color="#009E66" />
              <span>{PROFILE.location} • Available Worldwide (Remote / On-site)</span>
            </div>
          </div>

          <div className="social-marquee" aria-label="Social links train">
            <div className="social-marquee-track">
              {trainItems.map((item, idx) => (
                <a
                  key={`${item.name}-${idx}`}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className="social-train-item"
                  aria-label={item.name}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
