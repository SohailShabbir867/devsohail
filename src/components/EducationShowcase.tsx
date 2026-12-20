import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiCalendar,
  FiMapPin,
} from 'react-icons/fi';
import { EDUCATION_DATA } from '../data/constants';

const EDU_META = [
  {
    code: 'IUB',
    yearDisplay: '2025',
    location: 'Bahawalpur, PK',
    statusLabel: 'In Progress',
    progressPct: 45,
    tags: ['MERN Stack', 'REST APIs', 'Database Mgmt', 'Hackathons'],
  },
  {
    code: 'PC',
    yearDisplay: '2023',
    location: 'Zahir Peer, PK',
    statusLabel: 'Completed',
    progressPct: 100,
    tags: ['Mathematics', 'Physics', 'Computer Science', 'Science Clubs'],
  },
  {
    code: 'GHS',
    yearDisplay: '2019',
    location: 'Jajjah Abbasina, PK',
    statusLabel: 'Completed',
    progressPct: 100,
    tags: ['Computer Science', 'General Sciences', 'Tech Fairs'],
  },
];

const EducationShowcase = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeEdu = EDUCATION_DATA[activeIndex];
  const activeMeta = EDU_META[activeIndex] ?? EDU_META[0];

  const stepPrev = () =>
    setActiveIndex((prev) => (prev - 1 + EDUCATION_DATA.length) % EDUCATION_DATA.length);
  const stepNext = () =>
    setActiveIndex((prev) => (prev + 1) % EDUCATION_DATA.length);

  return (
    <section
      id="education"
      aria-labelledby="edu-showcase-heading"
      className="relative w-full overflow-hidden border-t border-ink/10 bg-dark-100/35 py-20 lg:py-28"
    >
      {/* Subtle Ambient Crimson Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-[380px] w-[380px] rounded-full bg-[#FF014F]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Asymmetric Split Editorial Layout (Figma Sticky Rail + Active Stage) */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column: Heading + Interactive Chapter Selector */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              Academic Foundation
            </p>
            <h2
              id="edu-showcase-heading"
              className="mt-3 font-serif text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Where I learned to{' '}
              <span className="italic text-accent-text">engineer.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15px]">
              Select or hover a milestone to inspect coursework, highlights, and academic focus.
            </p>

            {/* Chapter Switcher Rail (Works on Hover, Click/Tap, AND Keyboard!) */}
            <div
              role="tablist"
              aria-label="Education milestones"
              className="mt-8 flex flex-col divide-y divide-ink/10 border-y border-ink/10"
            >
              {EDUCATION_DATA.map((edu, index) => {
                const isSelected = activeIndex === index;
                const meta = EDU_META[index] ?? EDU_META[0];
                return (
                  <button
                    key={edu.degree}
                    type="button"
                    role="tab"
                    id={`edu-tab-${index}`}
                    aria-selected={isSelected}
                    aria-controls={`edu-panel-${index}`}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`focus-ring group relative flex w-full cursor-pointer items-center gap-4 py-4 text-left transition-colors sm:py-5 ${
                      isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {/* Animated Active Left Crimson Indicator Bar (Compositor-only transform) */}
                    {isSelected && (
                      <motion.span
                        layoutId="activeEduIndicator"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute -left-px bottom-3 top-3 w-[3px] rounded-full bg-[#FF014F] shadow-[0_0_14px_rgba(255,1,79,0.75)]"
                      />
                    )}

                    <span
                      className={`ml-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-[11px] font-bold transition-colors ${
                        isSelected
                          ? 'border-[#FF014F] bg-[#D60044] text-white'
                          : 'border-ink/15 bg-dark text-muted group-hover:border-[#FF014F]/50 group-hover:text-accent-text'
                      }`}
                    >
                      {meta.code}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] ${
                          isSelected ? 'text-accent-text' : 'text-muted'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')} · {edu.date}
                      </p>
                      <p
                        className={`mt-0.5 truncate font-serif text-lg font-bold transition-colors ${
                          isSelected ? 'text-ink' : 'text-soft/80 group-hover:text-ink'
                        }`}
                      >
                        {edu.degree}
                      </p>
                    </div>

                    <FiArrowRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0.5 text-accent-text'
                          : 'opacity-40 group-hover:translate-x-0.5 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stage Column: Oversized Editorial Degree Showcase Panel */}
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-dark p-6 shadow-2xl shadow-black/35 sm:p-9 lg:p-10">
              {/* Top Crimson Progress Track */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 h-[3px] bg-ink/10"
              >
                <motion.div
                  initial={false}
                  animate={{ scaleX: activeMeta.progressPct / 100 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-gradient-to-r from-[#B8003A] via-[#FF014F] to-[#FF85AD]"
                />
              </div>

              {/* Subtle Giant Editorial Year Watermark */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={`yr-${activeMeta.yearDisplay}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="pointer-events-none absolute -right-4 -top-6 select-none font-serif text-[110px] font-bold leading-none text-ink/[0.04] sm:text-[150px]"
                >
                  {activeMeta.yearDisplay}
                </motion.span>
              </AnimatePresence>

              {/* Active Degree Content Stage */}
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeEdu.degree}
                  id={`edu-panel-${activeIndex}`}
                  role="tabpanel"
                  aria-labelledby={`edu-tab-${activeIndex}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  {/* Meta Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF014F]/30 bg-[#FF014F]/10 text-accent-text">
                        {activeEdu.featured ? (
                          <FiBookOpen size={19} aria-hidden="true" />
                        ) : (
                          <FiAward size={19} aria-hidden="true" />
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-dark-100 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-soft">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            activeEdu.featured ? 'bg-emerald-400' : 'bg-[#FF014F]'
                          }`}
                        />
                        {activeMeta.statusLabel}
                      </span>
                    </div>

                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                      Chapter {String(activeIndex + 1).padStart(2, '0')} / {String(EDUCATION_DATA.length).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Degree Headline */}
                  <h3 className="mt-7 font-serif text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                    {activeEdu.degree}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-accent-text">
                    {activeEdu.institution}
                  </p>

                  {/* Date + Location Facts */}
                  <div className="mt-4 flex flex-wrap gap-5 text-xs font-medium text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar size={14} className="text-accent-text" aria-hidden="true" />
                      {activeEdu.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin size={14} className="text-accent-text" aria-hidden="true" />
                      {activeMeta.location}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="mt-6 max-w-2xl text-sm leading-relaxed text-soft/90 sm:text-[15.5px]">
                    {activeEdu.summary}
                  </p>

                  {/* Numbered Highlights */}
                  <div className="mt-7 border-t border-ink/10 pt-6">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted">
                      Key Highlights
                    </p>
                    <ol className="mt-4 space-y-3">
                      {activeEdu.highlights.map((highlight, idx) => (
                        <li key={highlight} className="flex items-start gap-3.5 text-sm leading-relaxed text-soft/90">
                          <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold text-accent-text">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Focus Tags */}
                  <div className="mt-7 flex flex-wrap gap-2">
                    {activeMeta.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#FF014F]/25 bg-[#FF014F]/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              </AnimatePresence>

              {/* Bottom Controls Row (Accessible Prev/Next + Dots) */}
              <div className="relative z-10 mt-9 flex items-center justify-between border-t border-ink/10 pt-5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  {EDUCATION_DATA.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-7 bg-[#FF014F]' : 'w-1.5 bg-ink/20'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={stepPrev}
                    aria-label="Previous degree"
                    className="focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-dark-100 text-ink transition-colors hover:border-[#FF014F] hover:bg-[#D60044] hover:text-white"
                  >
                    <FiArrowLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={stepNext}
                    aria-label="Next degree"
                    className="focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-dark-100 text-ink transition-colors hover:border-[#FF014F] hover:bg-[#D60044] hover:text-white"
                  >
                    <FiArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationShowcase;
