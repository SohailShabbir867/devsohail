import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCpu,
  FiLayers,
  FiLayout,
  FiRepeat,
  FiServer,
  FiShield,
} from 'react-icons/fi';
import type { IconType } from 'react-icons';
import {
  CAPABILITIES_DATA,
  PROCESS_STEPS,
  type CapabilityItem,
  type PageRoute,
} from '../data/constants';

const ICON_MAP: Record<CapabilityItem['iconName'], IconType> = {
  layers: FiLayers,
  cpu: FiCpu,
  repeat: FiRepeat,
  server: FiServer,
  layout: FiLayout,
  shield: FiShield,
};

interface CapabilitiesSectionProps {
  showProcess?: boolean;
  onNavigate?: (route: PageRoute) => void;
}

const CapabilitiesSection = ({
  showProcess = true,
  onNavigate,
}: CapabilitiesSectionProps) => {
  const shouldReduceMotion = useReducedMotion();
  // Hybrid hover + click-pin + focus (accessible for mouse, keyboard, and touch!)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null);

  const visibleIndex = hoveredIndex ?? pinnedIndex;
  const activeItem = visibleIndex !== null ? CAPABILITIES_DATA[visibleIndex] : null;
  const ActiveIcon = activeItem ? ICON_MAP[activeItem.iconName] : null;

  return (
    <section
      id="services"
      aria-labelledby="capabilities-title"
      className="relative w-full overflow-hidden bg-dark py-14 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-12 h-[380px] w-[380px] rounded-full bg-[#FF014F]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-between gap-4 border-b border-ink/10 pb-7 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              What I Do
            </p>
            <h2
              id="capabilities-title"
              className="mt-2 font-serif text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl lg:text-[2.35rem]"
            >
              Engineering for{' '}
              <span className="italic text-accent-text">modern teams</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-muted">
            From full-stack SaaS MVPs to AI agents, TypeScript MCP servers, and
            business automations — hover any row to inspect details.
          </p>
        </motion.header>

        {/* Compact Hairline Index + Always-Centered Hover Detail Card */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Compact Hairline Interactive Index List */}
          <div className="divide-y divide-ink/10 border-b border-ink/10 lg:col-span-5">
            {CAPABILITIES_DATA.map((item, index) => {
              const isActive = visibleIndex === index;
              const isPinned = pinnedIndex === index;
              const isMobileOpen = mobileOpenIndex === index;
              const ItemIcon = ICON_MAP[item.iconName];

              return (
                <div
                  key={item.number}
                  onMouseEnter={() => setHoveredIndex(index)}
                >
                  <button
                    type="button"
                    aria-pressed={isPinned}
                    aria-expanded={isMobileOpen || isActive}
                    onFocus={() => setHoveredIndex(index)}
                    onBlur={(e) => {
                      if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                        setHoveredIndex(null);
                      }
                    }}
                    onClick={() => {
                      setPinnedIndex((prev) => (prev === index ? null : index));
                      setMobileOpenIndex((prev) => (prev === index ? null : index));
                    }}
                    className={`focus-ring group flex w-full cursor-pointer items-center gap-3.5 rounded py-3.5 text-left transition-all duration-300 sm:gap-4 sm:py-4 ${
                      isActive
                        ? 'translate-x-1 text-ink'
                        : 'text-soft/80 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                        isActive ? 'text-accent-text' : 'text-muted'
                      }`}
                    >
                      {item.number}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#FF014F] bg-[#D60044] text-white shadow-[0_0_18px_rgba(255,1,79,0.45)]'
                          : 'border-ink/15 bg-transparent text-muted group-hover:border-[#FF014F]/50 group-hover:text-accent-text'
                      }`}
                    >
                      <ItemIcon size={14} aria-hidden="true" />
                    </span>

                    <span className="flex-1 font-serif text-base font-bold tracking-tight sm:text-lg">
                      {item.title}
                    </span>

                    <FiArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-accent-text'
                          : 'text-muted/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text'
                      }`}
                    />
                  </button>

                  {/* Inline Mobile Accordion Details (Tap to open/close) */}
                  <AnimatePresence initial={false}>
                    {isMobileOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-5 pl-11 pr-2">
                          <p className="text-sm leading-relaxed text-muted">
                            {item.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.deliverables.map((d) => (
                              <span
                                key={d}
                                className="rounded-full border border-[#FF014F]/30 bg-[#FF014F]/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-text"
                              >
                                {d}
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

          {/* Right Hover-Only Detail Card (Always centered vertically & horizontally) */}
          <div className="relative hidden py-4 lg:col-span-7 lg:flex lg:min-h-[390px] lg:items-center lg:justify-center">
            <AnimatePresence mode="wait">
              {activeItem && ActiveIcon ? (
                <motion.aside
                  key={activeItem.number}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-auto relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#FF014F]/35 bg-gradient-to-br from-dark-100 via-dark-100 to-[#220a14] p-6 shadow-2xl shadow-black/50 sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#FF014F]/25 blur-[65px]"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D60044] text-white shadow-[0_8px_24px_rgba(255,1,79,0.45)]">
                        <ActiveIcon size={20} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-3xl font-bold text-ink/15">
                        {activeItem.number}
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-accent-text">
                      Capability Details
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold leading-tight text-ink">
                      {activeItem.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-soft/90">
                      {activeItem.description}
                    </p>

                    <div className="mt-5 border-t border-ink/10 pt-3.5">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                        Includes
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {activeItem.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="rounded-full border border-[#FF014F]/30 bg-[#FF014F]/10 px-3 py-1 font-mono text-[11px] font-medium text-accent-text"
                          >
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="focus-ring mt-5 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full bg-[#D60044] px-5 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#B8003A]"
                      >
                        Discuss this scope
                        <FiArrowRight size={14} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </motion.aside>
              ) : (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-full min-h-[300px] items-center justify-center px-6 text-center"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted/70">
                    ← Hover or click a capability to inspect
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Connected Horizontal 4-Phase Process Strip */}
        {showProcess && (
          <div className="mt-20 border-t border-ink/10 pt-14 lg:mt-24">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                  How I Work
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  A calm, transparent <span className="italic text-accent-text">build process</span>
                </h3>
              </div>
              {onNavigate && (
                <a
                  href="/contact/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('contact');
                  }}
                  className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D60044] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B8003A]"
                >
                  Start a Project
                  <FiArrowRight aria-hidden="true" size={15} />
                </a>
              )}
            </div>

            <div className="relative mt-10">
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { scaleX: 0 }}
                whileInView={shouldReduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '0% 50%' }}
                className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-[#FF014F]/80 via-ink/25 to-[#FF014F]/80 lg:block"
              />
              <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {PROCESS_STEPS.map((step, index) => (
                  <motion.li
                    key={step.step}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="group relative transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FF014F]/50 bg-dark font-mono text-xs font-bold text-accent-text shadow-[0_0_20px_rgba(255,1,79,0.2)] transition-all duration-300 group-hover:border-[#FF014F] group-hover:bg-[#D60044] group-hover:text-white group-hover:shadow-[0_0_26px_rgba(255,1,79,0.5)]">
                      {step.step}
                    </span>
                    <h4 className="mt-5 font-serif text-xl font-bold text-ink transition-colors group-hover:text-accent-text">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CapabilitiesSection;
