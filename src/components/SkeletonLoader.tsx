export function SkeletonLoader() {
  return (
    <div aria-busy="true" aria-label="Loading portfolio">
      {/* Navbar Skeleton */}
      <header className="navbar">
        <div className="container navbar-inner">
          <div className="skeleton skeleton-logo" />
          <div className="skeleton-nav-group">
            <div className="skeleton skeleton-nav-item" />
            <div className="skeleton skeleton-nav-item" />
            <div className="skeleton skeleton-nav-item" />
            <div className="skeleton skeleton-btn-sm" />
          </div>
        </div>
      </header>

      <main>
        {/* Hero Skeleton */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-title-short" />
              <div className="skeleton skeleton-text" />
              <div className="skeleton skeleton-text-short" />

              <div className="hero-actions" style={{ marginTop: 28 }}>
                <div className="skeleton skeleton-btn" />
                <div className="skeleton skeleton-btn" />
              </div>

              <div className="hero-metrics">
                <div className="skeleton skeleton-metric" />
                <div className="skeleton skeleton-metric" />
                <div className="skeleton skeleton-metric" />
              </div>
            </div>
            <div aria-hidden="true" />
          </div>
        </section>

        {/* Capabilities Skeleton */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="skeleton skeleton-heading" />
              <div className="skeleton skeleton-text-short" />
            </div>

            <div className="capabilities-grid">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="capability-card">
                  <div className="skeleton skeleton-icon" />
                  <div className="skeleton skeleton-card-title" />
                  <div className="skeleton skeleton-text" />
                  <div className="skeleton skeleton-text-short" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Skeleton */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div className="skeleton skeleton-heading" />
            </div>

            <div className="projects-grid">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="project-card">
                  <div className="skeleton skeleton-pill" />
                  <div className="skeleton skeleton-card-title" style={{ marginTop: 16 }} />
                  <div className="skeleton skeleton-text" />
                  <div className="skeleton skeleton-text-short" />
                  <div className="skeleton-tags-row">
                    <div className="skeleton skeleton-tag" />
                    <div className="skeleton skeleton-tag" />
                    <div className="skeleton skeleton-tag" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
