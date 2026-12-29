import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { LoadingPage } from './components/LoadingPage';
import { SkeletonLoader } from './components/SkeletonLoader';

export function App() {
  const [phase, setPhase] = useState<'welcome' | 'skeleton' | 'ready'>('welcome');

  useEffect(() => {
    const skeletonTimer = setTimeout(() => {
      setPhase('skeleton');
    }, 3200);

    const readyTimer = setTimeout(() => {
      setPhase('ready');
    }, 3950);

    return () => {
      clearTimeout(skeletonTimer);
      clearTimeout(readyTimer);
    };
  }, []);

  return (
    <div>
      {phase !== 'ready' && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: '#000000',
            overflowY: 'auto',
          }}
        >
          {phase === 'welcome' ? <LoadingPage /> : <SkeletonLoader />}
        </div>
      )}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
