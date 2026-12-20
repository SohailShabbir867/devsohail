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
import BlogPage from './pages/BlogPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import {
  PAGE_META,
  SITE_DATA,
  type PageRoute,
  type PortfolioProject,
  type ProjectCategory,
} from './data/constants';

const resolveRouteFromLocation = (
  pathname: string,
  hash: string,
): { route: PageRoute; sectionId?: string; blogSlug?: string | null } => {
  // 1. Real clean paths for SEO-indexed Blog pages (/blog/ and /blog/<slug>/)
  const pathClean = pathname.replace(/\/+$/, '').trim();
  const blogMatch = pathClean.match(/^\/blog\/([^/]+)$/i);
  if (blogMatch) {
    return { route: 'blog', blogSlug: decodeURIComponent(blogMatch[1]) };
  }
  if (/^\/blog$/i.test(pathClean)) {
    return { route: 'blog', blogSlug: null };
  }

  // 2. Hash routes (backward compatible & SPA section links)
  const rawHash = hash.replace(/^#\/?/, '').trim();
  const cleanHash = rawHash.toLowerCase();
  if (cleanHash.startsWith('blog/')) {
    return { route: 'blog', blogSlug: rawHash.slice(5).trim() || null };
  }
  if (cleanHash === 'blog' || cleanHash === 'articles' || cleanHash === 'journal') {
    return { route: 'blog', blogSlug: null };
  }
  if (cleanHash === 'work' || cleanHash === 'projects' || cleanHash === 'portfolio') {
    return { route: 'work' };
  }
  if (cleanHash === 'services') return { route: 'home', sectionId: 'services' };
  if (cleanHash === 'about') return { route: 'about' };
  if (cleanHash === 'experience') return { route: 'about', sectionId: 'experience' };
  if (cleanHash === 'education') return { route: 'about', sectionId: 'education' };
  if (cleanHash === 'skills') return { route: 'about', sectionId: 'skills' };
  if (cleanHash === 'hobbies') return { route: 'about', sectionId: 'education' };
  if (cleanHash === 'contact') return { route: 'contact' };
  return { route: 'home' };
};

const routeToUrl = (route: PageRoute, sectionId?: string, blogSlug?: string | null): string => {
  if (route === 'blog') {
    return blogSlug ? `/blog/${encodeURIComponent(blogSlug)}/` : '/blog/';
  }
  if (sectionId) {
    return `/#${sectionId}`;
  }
  if (route === 'home') return '/';
  return `/#${route}`;
};

interface AppProps {
  initialRoute?: PageRoute;
  initialBlogSlug?: string | null;
}

function App({ initialRoute = 'home', initialBlogSlug = null }: AppProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeRoute, setActiveRoute] = useState<PageRoute>(initialRoute);
  const [workFilter, setWorkFilter] = useState<'All' | ProjectCategory>('All');
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialBlogSlug);
  const [transitionRoute, setTransitionRoute] = useState<PageRoute | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const applyMeta = useCallback((route: PageRoute) => {
    const meta = PAGE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute(
        'href',
        route === 'blog' ? `${SITE_DATA.domain}/blog/` : `${SITE_DATA.domain}/`,
      );
    }
    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) ogType.setAttribute('content', route === 'blog' ? 'website' : 'profile');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute(
        'href',
        route === 'blog' ? `${SITE_DATA.domain}/blog/` : `${SITE_DATA.domain}/`,
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, []);

  const handleSelectBlogPost = useCallback(
    (slug: string | null) => {
      setActiveBlogSlug(slug);
      const nextUrl = routeToUrl('blog', undefined, slug);
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      if (currentUrl !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      if (!slug) applyMeta('blog');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [applyMeta],
  );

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

      if (targetRoute === 'blog' && !sectionId) {
        setActiveBlogSlug(null);
      }

      if (targetRoute === activeRoute && !sectionId) {
        if (targetRoute === 'blog') applyMeta('blog');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (pushHistory) {
          const nextUrl = routeToUrl(targetRoute);
          const currentUrl = `${window.location.pathname}${window.location.hash}`;
          if (currentUrl !== nextUrl) {
            window.history.pushState(null, '', nextUrl);
          }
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
          const nextUrl = routeToUrl(targetRoute, sectionId);
          const currentUrl = `${window.location.pathname}${window.location.hash}`;
          if (currentUrl !== nextUrl) {
            window.history.pushState(null, '', nextUrl);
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
      const { route, sectionId, blogSlug } = resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash,
      );
      setActiveRoute(route);
      setActiveBlogSlug(route === 'blog' ? blogSlug ?? null : null);
      if (route !== 'blog' || !blogSlug) {
        applyMeta(route);
      }
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const resolved = resolveRouteFromLocation(window.location.pathname, window.location.hash);
    if (resolved.route !== 'home' || resolved.sectionId || resolved.blogSlug) {
      syncFromLocation();
    } else {
      applyMeta('home');
    }

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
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
              {activeRoute === 'blog' && (
                <BlogPage
                  activeSlug={activeBlogSlug}
                  onSelectPost={handleSelectBlogPost}
                  onNavigate={(route) => navigate(route)}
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
