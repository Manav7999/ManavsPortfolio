import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          Designed &amp; Engineered by{' '}
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{PROFILE.name}</span>{' '}
          • <span className="text-accent">AI Full-Stack Developer</span>
        </p>
      </div>
    </footer>
  );
}
