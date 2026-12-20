import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { PageRoute } from '../data/constants';

const ROUTE_LABELS: Record<PageRoute, string> = {
  home: 'LOADING HOME STUDIO',
  work: 'LOADING WORK ARCHIVE',
  blog: 'LOADING ENGINEERING BLOG',
  about: 'LOADING ABOUT & JOURNEY',
  contact: 'LOADING CONTACT DESK',
};

interface PageTransitionProps {
  route: PageRoute | null;
}

const PageTransition = ({ route }: PageTransitionProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {route && (
        <motion.div
          key={route}
          aria-live="polite"
          aria-label={ROUTE_LABELS[route]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.12 : 0.22 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#060608]/95 backdrop-blur-md"
        >
          <div className="flex flex-col items-center gap-4 px-6 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF014F]/35 bg-[#FF014F]/15 font-mono text-sm font-semibold text-[#FF4D88] shadow-[0_0_28px_rgba(255,1,79,0.3)]">
              &lt;/&gt;
            </span>
            <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              {ROUTE_LABELS[route]}
            </p>
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{
                  duration: shouldReduceMotion ? 0.12 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, #B8003A 0%, #FF014F 65%, #FF4D88 100%)',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageTransition;
