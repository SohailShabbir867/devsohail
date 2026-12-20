import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { EDUCATION_DATA, EDUCATION_INTRO } from '../data/constants';

const Education = () => {
  return (
    <section
      id="education"
      className="relative w-full py-20 lg:py-28 bg-dark overflow-hidden"
    >
      {/* Subtle ambient crimson background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-0 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-[140px] opacity-15 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,1,79,0.45) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full px-5 sm:px-6 mx-auto max-w-7xl lg:px-8">
        {/* ── Top Centered Section Header (matching Reeni reference) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <p className="mb-3 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.28em] text-accent-text">
            Academic Background
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight leading-[1.15]">
            Academic Journey &amp;
            <br />
            Core <span className="text-accent-text">Education</span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted">
            {EDUCATION_INTRO}
          </p>
        </motion.div>

        {/* ── Sub-section Heading with Decorative Dot-Line (matching reference) ── */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
            Education
          </h3>
          <div aria-hidden="true" className="flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-ink/30" />
            <span className="w-16 sm:w-24 h-px bg-ink/20" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF014F]" />
          </div>
        </motion.div>

        {/* ── Responsive Education Cards Grid ── */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {EDUCATION_DATA.map((edu, index) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-dark-100 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF014F]/45 hover:shadow-[0_14px_38px_rgba(255,1,79,0.12)] sm:p-7"
            >
              {/* Subtle top-right crimson hover sheen */}
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-44 h-44 rounded-full blur-[60px] bg-[#FF014F]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF014F]/20 bg-[#FF014F]/10 text-accent-text">
                    <FiAward size={18} aria-hidden="true" />
                  </span>
                  {edu.featured && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1.5 text-xs font-medium text-ink/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                      In progress
                    </span>
                  )}
                </div>

                <p className="mt-6 text-sm font-semibold tracking-wide text-ink/75">
                  {edu.date}
                </p>

                <h4 className="mt-2 text-xl font-bold leading-snug tracking-tight text-ink transition-colors duration-300 group-hover:text-accent-text sm:text-[22px]">
                  {edu.degree}
                </h4>

                <p className="mt-3 text-sm font-medium leading-relaxed text-soft">
                  {edu.institution}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {edu.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
