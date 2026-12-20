import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import PageTransition from './components/PageTransition';
import ProjectModal from './components/ProjectModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import {
  PAGE_META,
  type PageRoute,
  type PortfolioProject,
  type ProjectCategory,
} from './data/constants';

const resolveRouteFromHash = (hash: string): { route: PageRoute; sectionId?: string } => {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (clean === 'work' || clean === 'projects' || clean === 'portfolio') return { route: 'work' };
  if (clean === 'services') return { route: 'home', sectionId: 'services' };
  if (clean === 'about') return { route: 'about' };
  if (clean === 'experience') return { route: 'about', sectionId: 'experience' };
  if (clean === 'education') return { route: 'about', sectionId: 'education' };
  if (clean === 'skills') return { route: 'about', sectionId: 'skills' };
  if (clean === 'hobbies') return { route: 'about', sectionId: 'education' };
  if (clean === 'contact') return { route: 'contact' };
  return { route: 'home' };
};

function App() {
  const shouldReduceMotion = useReducedMotion();
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [workFilter, setWorkFilter] = useState<'All' | ProjectCategory>('All');
  const [transitionRoute, setTransitionRoute] = useState<PageRoute | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const applyMeta = useCallback((route: PageRoute) => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }, []);

  const navigate = useCallback(
    (
      targetRoute: PageRoute,
      sectionId?: string,
      filter?: 'All' | ProjectCategory,
      pushHistory = true,
    ) => {
      if (filter) {
        setWorkFilter(filter);
      } else if (targetRoute === 'work' && !sectionId) {
        setWorkFilter('All');
      }

      if (targetRoute === activeRoute && !sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (pushHistory && window.location.hash !== `#${targetRoute}`) {
          window.history.pushState(null, '', targetRoute === 'home' ? '#home' : `#${targetRoute}`);
        }
        return;
      }

      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }

      const showCurtain = targetRoute !== activeRoute && !shouldReduceMotion;
      if (showCurtain) {
        setTransitionRoute(targetRoute);
      }

      const delay = showCurtain ? 180 : 0;
      transitionTimerRef.current = window.setTimeout(() => {
        setActiveRoute(targetRoute);
        setSelectedProject(null);
        applyMeta(targetRoute);

        if (pushHistory) {
          const nextHash = sectionId
            ? `#${sectionId}`
            : targetRoute === 'home'
              ? '#home'
              : `#${targetRoute}`;
          if (window.location.hash !== nextHash) {
            window.history.pushState(null, '', nextHash);
          }
        }

        if (sectionId) {
          requestAnimationFrame(() => {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'auto' });
            }
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }

        if (showCurtain) {
          transitionTimerRef.current = window.setTimeout(() => {
            setTransitionRoute(null);
          }, 220);
        }
      }, delay);
    },
    [activeRoute, applyMeta, shouldReduceMotion],
  );

  useEffect(() => {
    const syncFromLocation = () => {
      const { route, sectionId } = resolveRouteFromHash(window.location.hash);
      setActiveRoute(route);
      applyMeta(route);
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    if (window.location.hash) {
      syncFromLocation();
    } else {
      applyMeta('home');
    }

    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, [applyMeta]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-dark text-ink">
        <ScrollProgress />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#D60044] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activeRoute={activeRoute} onNavigate={(route) => navigate(route)} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoute}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeRoute === 'home' && (
                <HomePage
                  onNavigate={(route, sectionId, filter) =>
                    navigate(route, sectionId, filter)
                  }
                />
              )}
              {activeRoute === 'work' && (
                <WorkPage
                  initialFilter={workFilter}
                  onNavigate={(route) => navigate(route)}
                  onSelectProject={setSelectedProject}
                />
              )}
              {activeRoute === 'about' && (
                <AboutPage onNavigate={(route) => navigate(route)} />
              )}
              {activeRoute === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer activeRoute={activeRoute} onNavigate={(route) => navigate(route)} />
        <WhatsAppWidget />
        <PageTransition route={transitionRoute} />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={(route) => navigate(route)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
