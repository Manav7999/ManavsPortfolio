import { BrainCircuit, Globe, ShieldCheck, Smartphone } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

const ICONS: Record<string, typeof BrainCircuit> = {
  ai: BrainCircuit,
  fullstack: Globe,
  mobile: Smartphone,
  security: ShieldCheck,
};

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Engineering intelligent products from{' '}
            <span className="text-accent">idea to deployment</span>.
          </h2>
          <p className="section-subtitle">
            As a final-year B.Tech CSE student, I bridge core computer science
            fundamentals with practical AI integration, building everything from
            medical report analyzers and local LLM assistants to custom app stores
            and encrypted real-time communicators.
          </p>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map((item) => {
            const Icon = ICONS[item.id] ?? BrainCircuit;
            return (
              <article key={item.id} className="capability-card">
                <div className="capability-head">
                  <span className="capability-icon">
                    <Icon size={18} />
                  </span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
