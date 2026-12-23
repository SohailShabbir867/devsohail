import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { SOCIAL_LINKS, type PageRoute } from '../data/constants';

interface CtaBannerProps {
  onNavigate: (route: PageRoute) => void;
}

const CtaBanner = ({ onNavigate }: CtaBannerProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="cta-banner-heading"
      className="relative w-full overflow-hidden bg-dark py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-[#FF014F]/25 bg-gradient-to-br from-[#121016] via-[#190c13] to-[#0a0a0e] px-6 py-12 text-white shadow-2xl shadow-black/60 sm:px-10 lg:px-14 lg:py-16"
        >
          {/* Ambient crimson flares */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 rounded-full bg-[#FF014F]/30 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#FF014F]/15 blur-[100px]"
          />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#FF4D88]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                Have a project in mind?
              </p>
              <h2
                id="cta-banner-heading"
                className="mt-4 font-serif text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                Let&apos;s build something{' '}
                <span className="italic text-[#FF4D88]">amazing</span> together
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Whether you need a full-stack SaaS MVP, an AI agent with MCP tools,
                a workflow automation, or a standout web platform — I&apos;m ready to
                help you ship.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="/contact/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('contact');
                  }}
                  className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D60044] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,1,79,0.35)] transition-all hover:-translate-y-0.5 hover:bg-[#B8003A]"
                >
                  Start a project
                  <FiArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#25D366]/60 hover:bg-[#25D366]/15"
                >
                  <FaWhatsapp size={17} aria-hidden="true" className="text-[#25D366]" />
                  WhatsApp me
                </a>
              </div>
            </div>

            <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
              <div
                aria-hidden="true"
                className="absolute bottom-2 h-56 w-56 rounded-full border border-[#FF014F]/30 bg-[#FF014F]/15 blur-xl sm:h-64 sm:w-64"
              />
              <img
                src="/assets/hero-portrait.webp"
                alt="Sohail Shabbir ready to collaborate"
                width={516}
                height={483}
                loading="lazy"
                decoding="async"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 78%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, black 78%, transparent 100%)',
                }}
                className="relative z-10 -mb-12 h-auto max-h-[280px] w-auto object-contain object-bottom drop-shadow-[0_0_32px_rgba(255,1,79,0.35)] sm:max-h-[320px] lg:-mb-16 lg:max-h-[340px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaBanner;
