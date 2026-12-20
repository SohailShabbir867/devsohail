import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

type ProjectCategory = 'Full-Stack' | 'AI' | 'Client Work' | 'Front-End';

interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string;
  image?: string;
  imageFit?: 'cover' | 'contain';
  live?: string;
  liveLabel?: string;
  github?: string;
  tags: string[];
}

const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'mern-dailyblogs',
    title: 'MERN Stack Blogging Website',
    category: 'Full-Stack',
    featured: true,
    description:
      'Full-stack MERN blogging platform featuring JWT authentication, rich text publishing, real-time chat interactions, and an integrated TypeScript MCP server for AI blog posting.',
    image: '/assets/projects/dailyblogs.webp',
    live: 'https://dailyblogs.website/',
    github: 'https://github.com/SohailShabbir867/Daily_Blogs',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express', 'MCP Server'],
  },
  {
    id: 'mern-roombridge',
    title: 'RoomBridge - Room & Hostel Finder',
    category: 'Full-Stack',
    featured: true,
    description:
      'Room and accommodation discovery platform built on the MERN stack, with real-time chat, geo-filtering, and verified property listings.',
    image: '/assets/projects/roombridge.webp',
    live: 'https://roombridge.site',
    tags: ['React.js', 'Tailwind CSS', 'Socket.io', 'MongoDB'],
  },
  {
    id: 'hassan-mahmood-portfolio',
    title: 'Hassan Mahmood — Developer Portfolio',
    category: 'Client Work',
    featured: true,
    description:
      'Client portfolio I designed and built end to end: multi-page Work, About, and Contact views with project filtering and case-study modals, a light/dark theme, scroll-reveal motion, an animated voice-intro avatar, and per-page SEO — all in a custom CSS design system.',
    live: 'https://hassanmahmood.dev',
    github: 'https://github.com/hassanmahmood2238-creator/dev-hassan',
    tags: ['React', 'Vite', 'Lucide Icons', 'Custom CSS', 'Dark Mode'],
  },
  {
    id: 'ai-researchflow',
    title: 'AI ResearchFlow',
    category: 'AI',
    featured: true,
    description:
      'Autonomous AI research engine powered by Google Gemini and arXiv APIs. It orchestrates parallel search, synthesizes academic literature, and generates structured reports.',
    image: '/assets/projects/researchflow.webp',
    tags: ['React.js', 'Gemini', 'arXiv API', 'AI Agents'],
  },
  {
    id: 'blizon-internal-portal',
    title: 'Blizon Internal Portal',
    category: 'Client Work',
    description:
      'Blizon’s internal portal brings EOS workflows and team chat together as a Slack replacement, with audio and video calling, AI-powered MCP proposal creation, and meeting summaries.',
    image: '/assets/projects/blizon-portal.webp',
    imageFit: 'contain',
    live: 'https://portal.blizon.tech',
    liveLabel: 'Open Portal',
    tags: [
      'Blizon EOS',
      'Team Chat',
      'Audio & Video',
      'AI MCP Proposals',
      'Meeting Summaries',
    ],
  },
  {
    id: 'food-garden',
    title: 'FoodGarden',
    category: 'Full-Stack',
    description:
      'Food ordering platform with dynamic menu filtering, interactive cart management, order tracking, and a responsive mobile-first interface.',
    image: '/assets/projects/foodgarden.webp',
    tags: ['React.js', 'Node.js', 'Tailwind CSS', 'Express'],
  },
  {
    id: 'ecommerce-platform',
    title: 'Modern E-Commerce Storefront',
    category: 'Front-End',
    description:
      'Responsive e-commerce storefront with category filtering, product search, cart state management, and an optimized checkout flow.',
    image: '/assets/projects/ecommerce.webp',
    live: 'https://SohailShabbir867.github.io/eCommerce-website/',
    github: 'https://github.com/SohailShabbir867/eCommerce-website',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'weather-app',
    title: 'Real-Time Weather Intelligence',
    category: 'Front-End',
    description:
      'Weather application using the OpenWeatherMap API for location-based forecasts and live weather updates.',
    image: '/assets/projects/weatherapp.webp',
    live: 'https://SohailShabbir867.github.io/my-app/',
    github: 'https://github.com/SohailShabbir867/my-app',
    tags: ['JavaScript', 'OpenWeather API', 'CSS3', 'Async/Await'],
  },
  {
    id: 'password-generator',
    title: 'Cryptographic Password Generator',
    category: 'Front-End',
    description:
      'Customizable password generator with character-set options, strength evaluation, and one-click clipboard copying.',
    image: '/assets/projects/password-generator.webp',
    live: 'https://SohailShabbir867.github.io/Password_Generator-/',
    github: 'https://github.com/SohailShabbir867/Password_Generator-',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Security'],
  },
];

const FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Full-Stack',
  'AI',
  'Client Work',
  'Front-End',
];

const PortfolioCard = ({
  project,
  index,
  shouldReduceMotion,
}: {
  project: PortfolioProject;
  index: number;
  shouldReduceMotion: boolean | null;
}) => (
  <motion.article
    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px', amount: 0.15 }}
    transition={{
      duration: 0.55,
      delay: (index % 3) * 0.07,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-dark-100 transition-colors duration-300 hover:border-[#FF014F]/45"
  >
    <div className="relative aspect-[16/10] overflow-hidden bg-dark">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} — web application built by Sohail Shabbir`}
          width={600}
          height={375}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full ${
            project.imageFit === 'contain'
              ? 'bg-[#eaf4e8] object-contain'
              : 'object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]'
          }`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(255,1,79,0.38),transparent_45%),linear-gradient(135deg,#17171d,#0a0a0e)]"
        >
          <span className="px-6 text-center font-display text-3xl font-extrabold tracking-tight text-white/90">
            hassanmahmood<span className="text-accent-text">.dev</span>
          </span>
        </div>
      )}
      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
        <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          {project.category}
        </span>
        {project.featured && (
          <span className="rounded-full bg-[#D60044] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            Featured
          </span>
        )}
      </div>
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h3 className="text-lg font-bold leading-snug text-ink sm:text-xl">
        {project.title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-[#FF014F]/25 bg-[#FF014F]/10 px-2.5 py-1 text-[11px] font-medium text-accent-text"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div
        className={`mt-5 grid gap-3 border-t border-ink/10 pt-4 ${
          project.live && project.github ? 'grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Live preview of ${project.title}`}
            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#D60044] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#B8003A]"
          >
            <FiExternalLink aria-hidden="true" size={15} />
            {project.liveLabel ?? 'Live Preview'}
          </a>
        ) : (
          <a
            href="#contact"
            aria-label={`Discuss a project like ${project.title}`}
            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#D60044] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#B8003A]"
          >
            Discuss a Similar Project
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
            className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-ink/15 bg-ink/[0.04] px-3 text-xs font-semibold text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10"
          >
            <FiGithub aria-hidden="true" size={15} />
            GitHub
          </a>
        )}
      </div>
    </div>
  </motion.article>
);

const Portfolio = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>(
    'All',
  );

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter(
            (project) => project.category === activeFilter,
          ),
    [activeFilter],
  );

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="relative w-full overflow-hidden bg-dark py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-24 top-1/4 h-[360px] w-[360px] rounded-full bg-[#FF014F]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#FF014F]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-10 max-w-3xl text-center lg:mb-12"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.26em] text-accent-text sm:text-sm">
            01 — Selected Work
          </p>
          <h2
            id="portfolio-title"
            className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Projects &amp; <span className="text-accent-text">Portfolio</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Selected web, SaaS, AI, and client projects — including a
            developer portfolio I built for a client. Every card shows its
            stack and links up front; no hover needed.
          </p>
        </motion.header>

        <div
          className="mb-8 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`focus-ring min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-[#D60044] bg-[#D60044] text-white'
                    : 'border-ink/15 bg-ink/[0.03] text-soft hover:border-[#FF014F]/60 hover:text-ink'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleProjects.map((project, index) => (
            <PortfolioCard
              key={project.id}
              project={project}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
