import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiCpu,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiTrendingUp,
  FiX,
} from 'react-icons/fi';
import { ProjectMockup } from './ProjectMockups';
import type { PageRoute, PortfolioProject } from '../data/constants';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

const ProjectModal = ({ project, onClose, onNavigate }: ProjectModalProps) => {
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = requestAnimationFrame(() => closeBtnRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      prevActive?.focus?.({ preventScroll: true });
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-ink/15 bg-dark-100 shadow-2xl shadow-black/80"
          >
            {/* Header Cover Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-dark sm:aspect-[21/10]">
              {project.useMockup ? (
                <div className="h-full w-full">
                  <ProjectMockup id={project.id} />
                </div>
              ) : project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className={`h-full w-full ${
                    project.imageFit === 'contain'
                      ? 'bg-[#eaf4e8] object-contain p-4'
                      : 'object-cover object-top'
                  }`}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(255,1,79,0.42),transparent_48%),linear-gradient(135deg,#17171d,#060608)]"
                >
                  <span className="px-6 text-center font-serif text-3xl font-bold tracking-tight text-white/95 sm:text-4xl">
                    {project.title}
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
              />

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="focus-ring absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur transition-colors hover:border-[#FF014F] hover:bg-[#D60044]"
              >
                <FiX size={18} aria-hidden="true" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                  BUILD · {project.number} · {project.year}
                </span>
                <span className="rounded-full bg-[#D60044] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                  {project.category}
                </span>
                {project.isPrivate && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-black/75 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur">
                    <FiLock size={11} aria-hidden="true" />
                    Private Client Dashboard
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <h2
                id="project-modal-title"
                className="font-serif text-2xl font-bold leading-tight text-ink sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-soft sm:text-[15px]">
                {project.description}
              </p>

              {/* Architecture + Outcome cards */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-ink/10 bg-dark p-4 sm:p-5">
                  <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-text">
                    <FiCpu size={14} aria-hidden="true" />
                    Architecture
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.architecture}
                  </p>
                </div>

                <div className="rounded-2xl border border-ink/10 bg-dark p-4 sm:p-5">
                  <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-text">
                    <FiTrendingUp size={14} aria-hidden="true" />
                    Outcome &amp; Impact
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.outcome}
                  </p>
                </div>
              </div>

              {/* Stack pills */}
              <div className="mt-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                  Tech Stack
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#FF014F]/25 bg-[#FF014F]/10 px-3 py-1.5 text-xs font-medium text-accent-text"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D60044] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8003A]"
                  >
                    <FiExternalLink size={15} aria-hidden="true" />
                    {project.liveLabel ?? 'Live Demo'}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('contact');
                    }}
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#D60044] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8003A]"
                  >
                    Discuss a Similar Project
                    <FiArrowRight size={15} aria-hidden="true" />
                  </button>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/15 bg-ink/[0.04] px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10"
                  >
                    <FiGithub size={15} aria-hidden="true" />
                    View GitHub
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="focus-ring ml-auto inline-flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
