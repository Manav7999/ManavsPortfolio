import { useEffect, useState } from 'react';
import { ChevronRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 60;
      setHidden(isScrolled);
      if (isScrolled) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${hidden ? 'navbar-hidden' : ''}`} aria-hidden={hidden}>
        <div className="container navbar-inner">
          <a href="#" className="brand-logo" aria-label="Manav's Portfolio Home">
            <span className="brand-monogram" aria-hidden="true">
              M<span className="text-accent">D</span>
            </span>
            <span className="brand-text">
              Manav&apos;s <span className="text-accent">Portfolio</span>
            </span>
          </a>

          <nav className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="nav-cta">
              <span>Connect</span>
            </a>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="mobile-drawer-header">
            <a
              href="#"
              className="mobile-drawer-brand"
              onClick={() => setMenuOpen(false)}
            >
              Manav&apos;s <span className="text-accent">Portfolio</span>
            </a>
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={18} strokeWidth={2.5} />
            </button>
          </div>

          <nav className="mobile-drawer-nav">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ChevronRight size={18} className="mobile-drawer-chevron" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href="#projects"
              className="mobile-drawer-btn-outline"
              onClick={() => setMenuOpen(false)}
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="mobile-drawer-btn-solid"
              onClick={() => setMenuOpen(false)}
            >
              Connect
            </a>
          </div>
        </div>
      )}
    </>
  );
}
