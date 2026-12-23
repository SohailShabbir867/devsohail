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

export const resolveRouteFromLocation = (
  pathname: string,
  hash: string,
): { route: PageRoute; sectionId?: string; blogSlug?: string | null; wasLegacyHash?: boolean } => {
  // 1. Real clean paths for all SEO-indexed pages
  const pathClean = pathname.replace(/\/+$/, '').trim();
  const pathLower = pathClean.toLowerCase();
  const blogMatch = pathClean.match(/^\/blog\/([^/]+)$/i);
  if (blogMatch) {
    return { route: 'blog', blogSlug: decodeURIComponent(blogMatch[1]) };
  }
  if (pathLower === '/blog') {
    return { route: 'blog', blogSlug: null };
  }
  if (pathLower === '/work' || pathLower === '/projects' || pathLower === '/portfolio') {
    return { route: 'work' };
  }
  if (pathLower === '/about') {
    const cleanSection = hash.replace(/^#\/?/, '').trim().toLowerCase();
    return {
      route: 'about',
      sectionId: ['experience', 'education', 'skills', 'journey'].includes(cleanSection)
        ? cleanSection
        : undefined,
    };
  }
  if (pathLower === '/contact') {
    return { route: 'contact' };
  }

  // 2. Legacy hash routes (backward-compatible redirect to canonical clean URLs)
  const rawHash = hash.replace(/^#\/?/, '').trim();
  const cleanHash = rawHash.toLowerCase();
  if (cleanHash.startsWith('blog/')) {
    return { route: 'blog', blogSlug: rawHash.slice(5).trim() || null, wasLegacyHash: true };
  }
  if (cleanHash === 'blog' || cleanHash === 'articles' || cleanHash === 'journal') {
    return { route: 'blog', blogSlug: null, wasLegacyHash: true };
  }
  if (cleanHash === 'work' || cleanHash === 'projects' || cleanHash === 'portfolio') {
    return { route: 'work', wasLegacyHash: true };
  }
  if (cleanHash === 'services') return { route: 'home', sectionId: 'services' };
  if (cleanHash === 'about') return { route: 'about', wasLegacyHash: true };
  if (cleanHash === 'experience') return { route: 'about', sectionId: 'experience', wasLegacyHash: true };
  if (cleanHash === 'education') return { route: 'about', sectionId: 'education', wasLegacyHash: true };
  if (cleanHash === 'skills') return { route: 'about', sectionId: 'skills', wasLegacyHash: true };
  if (cleanHash === 'hobbies') return { route: 'about', sectionId: 'journey', wasLegacyHash: true };
  if (cleanHash === 'contact') return { route: 'contact', wasLegacyHash: true };
  return { route: 'home' };
};

export const routeToUrl = (
  route: PageRoute,
  sectionId?: string,
  blogSlug?: string | null,
): string => {
  if (route === 'blog') {
    return blogSlug ? `/blog/${encodeURIComponent(blogSlug)}/` : '/blog/';
  }
  const basePath = route === 'home' ? '/' : `/${route}/`;
  return sectionId ? `${basePath}#${sectionId}` : basePath;
};

const routeToCanonicalUrl = (route: PageRoute, blogSlug?: string | null): string => {
  if (route === 'blog') {
    return blogSlug
      ? `${SITE_DATA.domain}/blog/${encodeURIComponent(blogSlug)}/`
      : `${SITE_DATA.domain}/blog/`;
  }
  return route === 'home' ? `${SITE_DATA.domain}/` : `${SITE_DATA.domain}/${route}/`;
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
    const canonicalUrl = routeToCanonicalUrl(route);
    document.title = meta.title;
    const setAttr = (selector: string, attr: 'content' | 'href', value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    setAttr('meta[name="description"]', 'content', meta.description);
    setAttr('link[rel="canonical"]', 'href', canonicalUrl);
    setAttr('meta[property="og:type"]', 'content', route === 'home' ? 'profile' : 'website');
    setAttr('meta[property="og:url"]', 'content', canonicalUrl);
    setAttr('meta[property="og:title"]', 'content', meta.title);
    setAttr('meta[property="og:description"]', 'content', meta.description);
    setAttr('meta[name="twitter:url"]', 'content', canonicalUrl);
    setAttr('meta[name="twitter:title"]', 'content', meta.title);
    setAttr('meta[name="twitter:description"]', 'content', meta.description);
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
    const syncFromLocation = (isInitial = false) => {
      const { route, sectionId, blogSlug, wasLegacyHash } = resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash,
      );
      setActiveRoute(route);
      setActiveBlogSlug(route === 'blog' ? blogSlug ?? null : null);
      if (wasLegacyHash) {
        const canonicalPath = routeToUrl(route, sectionId, blogSlug);
        window.history.replaceState(null, '', canonicalPath);
      }
      if (route !== 'blog' || !blogSlug) {
        applyMeta(route);
      }
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else if (!isInitial) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    const resolved = resolveRouteFromLocation(window.location.pathname, window.location.hash);
    if (resolved.wasLegacyHash || resolved.sectionId) {
      syncFromLocation(true);
    } else if (resolved.route !== 'blog' || !resolved.blogSlug) {
      applyMeta(resolved.route);
    }

    const onLocationChange = () => syncFromLocation(false);
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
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
          <AnimatePresence initial={false} mode="wait">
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
                  onSelectBlogPost={(slug) => {
                    setActiveRoute('blog');
                    handleSelectBlogPost(slug);
                  }}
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
