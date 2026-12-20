import { motion } from 'framer-motion';
import { FiArrowUpRight, FiExternalLink, FiGithub, FiLock } from 'react-icons/fi';
import { ProjectMockup } from './ProjectMockups';
import type { PortfolioProject } from '../data/constants';

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  shouldReduceMotion: boolean | null;
  onSelect: (project: PortfolioProject) => void;
}

const ProjectCard = ({
  project,
  index,
  shouldReduceMotion,
  onSelect,
}: ProjectCardProps) => (
  <motion.article
    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px', amount: 0.15 }}
    transition={{
      duration: 0.52,
      delay: (index % 3) * 0.06,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-dark-100 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF014F]/45 hover:shadow-[0_18px_40px_-20px_rgba(255,1,79,0.28)]"
  >
    {/* Clickable Cover opening Case-Study Modal */}
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`Inspect case study for ${project.title}`}
      className="focus-ring relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-dark text-left"
    >
      {project.useMockup ? (
        <div className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]">
          <ProjectMockup id={project.id} />
        </div>
      ) : project.image ? (
        <img
          src={project.image}
          alt={`${project.title} — web application built by Sohail Shabbir`}
          width={600}
          height={375}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full ${
            project.imageFit === 'contain'
              ? 'bg-[#eaf4e8] object-contain p-3 transition-transform duration-700 group-hover:scale-[1.03]'
              : 'object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]'
          }`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(255,1,79,0.42),transparent_48%),linear-gradient(135deg,#17171d,#060608)]"
        >
          <span className="px-6 text-center font-serif text-2xl font-bold tracking-tight text-white/95">
            {project.title}
          </span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
      />

      {/* Top badges */}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-white backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
          BUILD · {project.number}
        </span>
        {project.isPrivate ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-black/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur">
            <FiLock size={10} aria-hidden="true" />
            Private Client
          </span>
        ) : (
          project.featured && (
            <span className="rounded-full bg-[#D60044] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-white shadow-md shadow-black/40">
              Featured
            </span>
          )
        )}
      </div>

      {/* Bottom hover hint */}
      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#FF85AD]">
          {project.category} · {project.year}
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur transition-colors duration-300 group-hover:border-[#FF014F] group-hover:bg-[#D60044]">
          <FiArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>
    </button>

    {/* Card Body */}
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="focus-ring rounded text-left"
      >
        <h3 className="font-serif text-xl font-bold leading-snug text-ink transition-colors group-hover:text-accent-text">
          {project.title}
        </h3>
      </button>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tags.slice(0, 4).map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-ink/10 bg-ink/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-soft"
          >
            {tag}
          </li>
        ))}
        {project.tags.length > 4 && (
          <li className="rounded-full border border-[#FF014F]/25 bg-[#FF014F]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent-text">
            +{project.tags.length - 4}
          </li>
        )}
      </ul>

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-ink/10 pt-4">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="focus-ring inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#D60044] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#B8003A]"
        >
          Case Study
          <FiArrowUpRight size={14} aria-hidden="true" />
        </button>

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live preview of ${project.title}`}
            title={project.liveLabel ?? 'Live Preview'}
            className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/15 bg-ink/[0.04] text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10 hover:text-accent-text"
          >
            <FiExternalLink size={15} aria-hidden="true" />
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            title="GitHub Repository"
            className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/15 bg-ink/[0.04] text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10 hover:text-accent-text"
          >
            <FiGithub size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  </motion.article>
);

export default ProjectCard;
