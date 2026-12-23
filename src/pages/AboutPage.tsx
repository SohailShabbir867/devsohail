import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiChevronDown,
  FiCode,
  FiCpu,
  FiDownload,
  FiMonitor,
  FiSearch,
  FiShield,
  FiTerminal,
} from 'react-icons/fi';
import {
  SiCloudflare,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import EducationShowcase from '../components/EducationShowcase';
import CtaBanner from '../components/CtaBanner';
import {
  ABOUT_INFO_ITEMS,
  EXPERIENCE_DATA,
  HOME_STATS,
  JOURNEY_MILESTONES,
  SITE_DATA,
  type PageRoute,
} from '../data/constants';

interface SkillGroup {
  category: string;
  items: Array<{
    name: string;
    icon: typeof FiCpu;
    themeAware?: boolean;
    color?: string;
  }>;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & UI',
    items: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, themeAware: true },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#EAB308' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#22C55E' },
      { name: 'Express.js', icon: SiExpress, themeAware: true },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
    ],
  },
  {
    category: 'AI & Automation',
    items: [
      { name: 'AI Agents', icon: FiCpu, color: '#FF4D88' },
      { name: 'MCP Servers', icon: FiCode, color: '#FF5C91' },
      { name: 'RAG Systems', icon: FiSearch, color: '#F59E0B' },
      { name: 'n8n Automation', icon: SiN8N, color: '#EA4B71' },
    ],
  },
  {
    category: 'Cloud & Systems',
    items: [
      { name: 'Cloudflare', icon: SiCloudflare, color: '#F38020' },
      { name: 'Linux', icon: SiLinux, themeAware: true },
      { name: 'Terminal / CLI', icon: FiTerminal, themeAware: true },
      { name: 'Security Basics', icon: FiShield, color: '#10B981' },
    ],
  },
];

const HOBBY_TAGS = [
  { label: 'Web Architecture', icon: FiCode },
  { label: 'AI & RAG Research', icon: FiCpu },
  { label: 'API Docs Deep-Dives', icon: FiSearch },
  { label: 'Linux Terminal', icon: FiTerminal },
  { label: 'Cybersecurity (Kali)', icon: FiShield },
  { label: 'OS Tuning', icon: FiMonitor },
];

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const AboutPage = ({ onNavigate }: AboutPageProps) => {
  const shouldReduceMotion = useReducedMotion();
  const [expandedExp, setExpandedExp] = useState<string>(EXPERIENCE_DATA[0].id);

  return (
    <>
      {/* ── 1. Clean Open About Hero ── */}
      <section className="relative w-full overflow-hidden bg-dark pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-[440px] w-[440px] rounded-full bg-[#FF014F]/20 blur-[145px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                About Me
              </p>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Quiet craft, scalable{' '}
                <span className="italic text-accent-text">systems.</span>
              </h1>
              <p className="mt-5 font-serif text-lg italic text-soft sm:text-xl">
                Full-Stack MERN Developer · AI Agents · TypeScript MCP Engineer
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15.5px]">
                I am {SITE_DATA.name} (Dev Sohail), based in {SITE_DATA.location},
                pursuing a BS in Software Engineering at The Islamia University of
                Bahawalpur (IUB). I design and ship fast, scalable web applications,
                AI-powered workflows, and clean API architectures for remote clients.
              </p>

              {/* Hairline inline personal facts — zero boxes! */}
              <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-2.5 border-y border-ink/10 py-5 sm:grid-cols-2">
                {ABOUT_INFO_ITEMS.map((info) => (
                  <div key={info.label} className="flex items-center gap-2.5 text-sm">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF014F]" aria-hidden="true" />
                    <dt className="min-w-[66px] font-mono text-[11px] uppercase tracking-wider text-muted">
                      {info.label}
                    </dt>
                    <dd className="break-words font-medium text-ink">
                      {info.href ? (
                        <a href={info.href} className="focus-ring rounded hover:text-accent-text">
                          {info.value}
                        </a>
                      ) : (
                        info.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_DATA.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D60044] px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#B8003A]"
                >
                  Download CV
                  <FiDownload size={15} aria-hidden="true" />
                </a>
                <a
                  href="/contact/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('contact');
                  }}
                  className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 bg-dark-100 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10"
                >
                  Start a conversation
                  <FiArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            {/* Right Framed Waving 3D Avatar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="relative flex justify-center lg:col-span-5"
            >
              <div className="relative flex aspect-square w-full max-w-[340px] items-end justify-center sm:max-w-[390px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full shadow-[0_26px_85px_-10px_rgba(255,1,79,0.52)]"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, #FF5C91 0%, #E60047 46%, #5B001C 100%)',
                  }}
                />
                <img
                  src="/assets/avatar/speaking-b.webp"
                  alt="3D Avatar of Sohail Shabbir waving hello"
                  width={383}
                  height={860}
                  className="relative z-10 h-[106%] w-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(0,0,0,0.48)]"
                />
                <div className="absolute bottom-5 right-0 z-20 rounded-full border border-ink/15 bg-dark-100/95 px-4 py-2 shadow-xl backdrop-blur">
                  <p className="font-mono text-[10.5px] font-semibold text-ink">
                    <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400" />
                    BS SE · IUB (2025–Present)
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hairline Stats Bar — Zero boxed cards */}
          <div className="mt-16 grid grid-cols-2 gap-y-6 border-t border-ink/10 pt-10 sm:grid-cols-4 sm:divide-x sm:divide-ink/10">
            {HOME_STATS.map((stat, i) => (
              <div key={stat.label} className={i > 0 ? 'sm:pl-8' : ''}>
                <p className="font-serif text-4xl font-bold text-accent-text sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Editorial Work Experience (Expandable Hairline Rows — Zero flip cards!) ── */}
      <section
        id="experience"
        aria-labelledby="exp-heading"
        className="relative w-full border-t border-ink/10 bg-dark-100/35 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                Experience
              </p>
              <h2
                id="exp-heading"
                className="mt-3 font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl"
              >
                Where I&apos;ve <span className="italic text-accent-text">shipped</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Roles building full-stack SaaS dashboards, AI-powered workflows, and
                reusable React interfaces.
              </p>
              <div className="mt-7 overflow-hidden rounded-2xl border border-ink/10">
                <img
                  src="/assets/about-portrait.webp"
                  alt="Sohail Shabbir studio portrait"
                  width={1040}
                  height={791}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-8">
              {EXPERIENCE_DATA.map((exp) => {
                const isOpen = expandedExp === exp.id;
                return (
                  <div key={exp.id} className="py-7">
                    <button
                      type="button"
                      onClick={() => setExpandedExp(isOpen ? '' : exp.id)}
                      aria-expanded={isOpen}
                      className="focus-ring group flex w-full cursor-pointer items-start justify-between gap-4 rounded text-left"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-text">
                            {exp.focusTag}
                          </span>
                          {exp.period && (
                            <span className="font-mono text-[11px] text-muted">
                              · {exp.period}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 font-serif text-2xl font-bold text-ink transition-colors group-hover:text-accent-text sm:text-3xl">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-soft">
                          {exp.company}{' '}
                          <span className="font-normal text-muted">
                            — Highlight: {exp.projectHighlight}
                          </span>
                        </p>
                      </div>

                      <FiChevronDown
                        size={20}
                        aria-hidden="true"
                        className={`mt-2 shrink-0 text-muted transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-accent-text' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-5">
                            <p className="text-sm leading-relaxed text-soft/90">
                              {exp.summary}
                            </p>
                            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                              {exp.responsibilities.map((item) => (
                                <li key={item} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF014F]"
                                  />
                                  {item}
                                </li>
                              ))}
                            </ul>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-ink/10 bg-dark px-3 py-1 font-mono text-[11px] text-soft"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Sleek Categorized Skills Index (Open rows, zero flip-card clutter!) ── */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="relative w-full border-t border-ink/10 bg-dark py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl lg:text-5xl"
            >
              Tools of the <span className="italic text-accent-text">trade</span>
            </h2>
          </div>

          <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="grid items-start gap-5 py-7 md:grid-cols-12 md:items-center"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent-text md:col-span-3">
                  {group.category}
                </p>
                <ul className="flex flex-wrap gap-2.5 md:col-span-9">
                  {group.items.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <li
                        key={skill.name}
                        className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-dark-100 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-[#FF014F]/50"
                      >
                        <Icon
                          size={16}
                          aria-hidden="true"
                          className={skill.themeAware ? 'text-ink' : ''}
                          style={skill.themeAware ? undefined : { color: skill.color }}
                        />
                        {skill.name}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Creative Figma-Style Education Showcase ── */}
      <EducationShowcase />

      {/* ── 5. Minimal Horizontal Journey Timeline + Beyond Code ── */}
      <section
        id="journey"
        aria-labelledby="journey-heading"
        className="relative w-full overflow-hidden border-t border-ink/10 bg-dark py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                My Journey
              </p>
              <h2
                id="journey-heading"
                className="mt-3 font-serif text-3xl font-bold text-ink sm:text-4xl"
              >
                Every day, <span className="italic text-accent-text">one more commit</span>
              </h2>
            </div>
          </div>

          <div className="relative mt-12">
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              whileInView={shouldReduceMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '0% 50%' }}
              className="pointer-events-none absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-[#FF014F]/80 via-ink/20 to-[#FF014F]/80 lg:block"
            />
            <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
              {JOURNEY_MILESTONES.map((step, idx) => (
                <motion.li
                  key={step.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="relative z-10 inline-block h-3.5 w-3.5 rounded-full border-2 border-[#FF014F] bg-dark shadow-[0_0_12px_rgba(255,1,79,0.55)]"
                  />
                  <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                    {step.step} · {step.period}
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-soft">{step.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Lightweight Inline Hobbies Row */}
          <div className="mt-16 border-t border-ink/10 pt-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
              Beyond Code · Curiosity &amp; Interests
            </p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {HOBBY_TAGS.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-dark-100 px-4 py-2 text-xs font-medium text-soft transition-colors hover:border-[#FF014F]/40 hover:text-ink"
                >
                  <Icon size={14} className="text-accent-text" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner onNavigate={onNavigate} />
    </>
  );
};

export default AboutPage;
