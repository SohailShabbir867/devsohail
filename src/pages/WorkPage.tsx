import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import CtaBanner from '../components/CtaBanner';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_FILTERS,
  type PageRoute,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/constants';

interface WorkPageProps {
  initialFilter?: 'All' | ProjectCategory;
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

const WorkPage = ({
  initialFilter = 'All',
  onNavigate,
  onSelectProject,
}: WorkPageProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>(initialFilter);

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      {/* Dark Split Work Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#08080b] pt-28 pb-16 text-white lg:pt-36 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-1/2 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-[#FF014F]/25 blur-[145px]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#FF5C91]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                Work Archive · {String(PORTFOLIO_PROJECTS.length).padStart(2, '0')} Builds
              </p>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                The full <span className="italic text-[#FF5C91]">code bay</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Client SaaS dashboards like C17 Speed-to-Lead, AI agents like AI
                ResearchFlow, full-stack MERN builds, and interactive portfolios —
                click any build to inspect its architecture, stack, and outcomes.
              </p>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="flex justify-center lg:col-span-5 lg:justify-end"
            >
              <div className="relative flex h-64 w-64 items-end justify-center overflow-hidden rounded-full border border-[#FF014F]/45 bg-gradient-to-b from-[#2a0916] to-[#0b0b10] shadow-[0_0_80px_rgba(255,1,79,0.32)] sm:h-72 sm:w-72">
                <img
                  src="/assets/hero-portrait.webp"
                  alt="Sohail Shabbir"
                  width={516}
                  height={483}
                  className="h-[92%] w-auto object-contain object-bottom grayscale contrast-110 transition-all duration-500 hover:grayscale-0"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filterable Archive Grid */}
      <section
        aria-label="All portfolio projects"
        className="relative w-full overflow-hidden bg-dark py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-ink/10 pb-8 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_FILTERS.map((filter) => {
                const count =
                  filter === 'All'
                    ? PORTFOLIO_PROJECTS.length
                    : PORTFOLIO_PROJECTS.filter((p) => p.category === filter).length;
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`focus-ring inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'border-[#D60044] bg-[#D60044] text-white shadow-[0_6px_20px_rgba(255,1,79,0.35)]'
                        : 'border-ink/15 bg-dark-100 text-soft hover:border-[#FF014F]/60 hover:text-ink'
                    }`}
                  >
                    {filter}
                    <span
                      className={`font-mono text-[10.5px] ${
                        isActive ? 'text-white/90' : 'text-muted'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Showing {visibleProjects.length} of {PORTFOLIO_PROJECTS.length}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  shouldReduceMotion={shouldReduceMotion}
                  onSelect={onSelectProject}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </>
  );
};

export default WorkPage;
