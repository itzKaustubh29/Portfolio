import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import LandingPage from './components/landing_page';
import Loadingpage from './components/loadingpage';
import { useAppReady } from './hooks/useAppReady';

const AboutPage = lazy(() => import('./components/about'));
const Projects = lazy(() => import('./components/projects'));
const Contact = lazy(() => import('./components/Contact'));

// Scroll-spy sections (navbar items)
const SCROLL_SECTIONS = ['home', 'about', 'projects', 'contact'];
const NAV_OFFSET = 110; // approx fixed navbar height

function App() {
  const { isExiting, showLoader } = useAppReady();
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = useCallback((sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollPos = window.scrollY + NAV_OFFSET;
      const viewportBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // At the bottom of the page, always highlight Contact
      if (viewportBottom >= docHeight - 80) {
        setActiveSection((prev) => (prev !== 'contact' ? 'contact' : prev));
        return;
      }

      let current = SCROLL_SECTIONS[0];
      let bestTop = -Infinity;

      for (const id of SCROLL_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;

        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;

        if (scrollPos >= top && scrollPos < bottom) {
          if (top > bestTop) {
            bestTop = top;
            current = id;
          }
        }
      }

      // Fallback: last section whose top we've scrolled past
      if (bestTop === -Infinity) {
        for (const id of SCROLL_SECTIONS) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.offsetTop <= scrollPos) current = id;
        }
      }

      setActiveSection((prev) => (prev !== current ? current : prev));
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!showLoader) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showLoader]);

  return (
    <>
      {showLoader && <Loadingpage isExiting={isExiting} />}

      <div className="App">
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
        <LandingPage onNavigate={scrollToSection} />

        <Suspense fallback={null}>
          <AboutPage onNavigate={scrollToSection} />
          <Projects />
          <Contact />
        </Suspense>
      </div>
    </>
  );
}

export default App;
