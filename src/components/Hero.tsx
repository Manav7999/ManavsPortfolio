import { useEffect, useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const HERO_IMAGES = ['/hero-1.svg', '/hero-2.svg', '/hero-3.svg'];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3200);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title">
            Hi, I&apos;m <span className="text-accent">{PROFILE.name}</span>.
            <br />
            AI Full-Stack Developer &amp; Software Engineer.
          </h1>

          <p className="hero-description">{PROFILE.subheadline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} />
            </a>
            <a
              href="https://manavstech.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Globe size={17} />
              <span>Tech Website</span>
            </a>
          </div>

          <div className="hero-metrics">
            <div>
              <div className="metric-value">
                10<span>+</span>
              </div>
              <div className="metric-label">Shipped Projects</div>
            </div>
            <div>
              <div className="metric-value">
                AI<span>+</span>Web
              </div>
              <div className="metric-label">Full-Stack &amp; Mobile</div>
            </div>
            <div>
              <div className="metric-value">
                E2EE<span></span>
              </div>
              <div className="metric-label">Security-First Builds</div>
            </div>
          </div>
        </div>

        {/* Right column: 3 SVG showcase (desktop only) */}
        <div className="hero-desktop-visuals" aria-hidden="true">
          <div className="hero-svg-stage">
            {HERO_IMAGES.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`hero-svg-img ${idx === activeIndex ? 'active' : ''}`}
              />
            ))}
          </div>
          <div className="hero-svg-dots">
            {HERO_IMAGES.map((src, idx) => (
              <button
                key={src}
                type="button"
                className={`hero-svg-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show illustration ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
