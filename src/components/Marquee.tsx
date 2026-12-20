import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/constants';

const MarqueeRow = ({
  items,
  direction,
}: {
  items: string[];
  direction: 'left' | 'right';
}) => {
  const repeated = [...items, ...items];
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="overflow-hidden">
      <div className={trackClass}>
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
          >
            <span className="whitespace-nowrap font-serif text-2xl font-semibold tracking-tight text-ink/85 sm:text-3xl lg:text-4xl">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#FF014F]/80 shadow-[0_0_12px_rgba(255,1,79,0.55)]"
            />
          </span>
        ))}
      </div>
    </div>
  );
};

const Marquee = () => {
  return (
    <section
      aria-label="Core engineering capabilities"
      className="marquee-wrapper relative w-full overflow-hidden border-y border-ink/[0.08] bg-dark-100/60 py-7 sm:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-dark to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-dark to-transparent sm:w-28"
      />
      <div className="space-y-4 sm:space-y-5">
        <MarqueeRow items={MARQUEE_ROW_1} direction="left" />
        <MarqueeRow items={MARQUEE_ROW_2} direction="right" />
      </div>
    </section>
  );
};

export default Marquee;
