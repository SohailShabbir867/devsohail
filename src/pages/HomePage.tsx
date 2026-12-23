import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiDownload } from 'react-icons/fi';
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from 'react-icons/fa';
import HeroAvatar from '../components/HeroAvatar';
import Marquee from '../components/Marquee';
import CapabilitiesSection from '../components/CapabilitiesSection';
import CtaBanner from '../components/CtaBanner';
import { BLOG_POSTS } from '../data/blogs';
import {
  HOME_STATS,
  PORTFOLIO_PROJECTS,
  PROJECT_FILTERS,
  SITE_DATA,
  SOCIAL_LINKS,
  type PageRoute,
  type ProjectCategory,
} from '../data/constants';

const HERO_SOCIALS = [
  { name: 'LinkedIn', href: SOCIAL_LINKS.linkedin, icon: FaLinkedinIn },
  { name: 'GitHub', href: SOCIAL_LINKS.github, icon: FaGithub },
  { name: 'Instagram', href: SOCIAL_LINKS.instagram, icon: FaInstagram },
  { name: 'Facebook', href: SOCIAL_LINKS.facebook, icon: FaFacebookF },
  { name: 'WhatsApp', href: SOCIAL_LINKS.whatsapp, icon: FaWhatsapp },
];

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string, filter?: 'All' | ProjectCategory) => void;
  onSelectBlogPost?: (slug: string) => void;
}

const HomePage = ({ onNavigate, onSelectBlogPost }: HomePageProps) => {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const titleParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  return (
    <>
      {/* ── SECTION 1: Editorial Hero Stage with Live Voice 3D Avatar ── */}
      <section
        ref={heroRef}
        id="home"
        aria-label="Sohail Shabbir — Full Stack Developer, AI Agents and Automation"
        className="relative flex min-h-screen w-full items-center overflow-hidden bg-dark pt-24 pb-20 lg:pt-28 lg:pb-24"
      >
        {/* Subtle studio radial ambient glows with scroll parallax */}
        <motion.div
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { y: orbParallaxY }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full bg-[#FF014F]/15 blur-[135px]" />
          <div className="absolute -right-24 top-1/4 h-[500px] w-[500px] rounded-full bg-[#FF014F]/20 blur-[145px]" />
          <div className="absolute bottom-0 left-1/3 h-[260px] w-[540px] rounded-full bg-[#FF014F]/[0.08] blur-[130px]" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          {/* Single Visible Editorial H1 across Mobile & Desktop (Mobile-First SEO) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: titleParallaxY }}
            initial={false}
            className="mb-8 text-center sm:mb-10 lg:mb-14"
          >
            <h1 className="font-serif text-5xl font-bold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-[88px]">
              <span>{SITE_DATA.firstName}</span>{' '}
              <span className="italic font-semibold text-accent-text">
                {SITE_DATA.lastName}
              </span>
            </h1>
          </motion.div>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Intro Block */}
            <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FF014F]/40 bg-[#FF014F]/10 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent-text">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                />
                Available for new projects
              </span>

              <p className="mt-5 font-serif text-xl font-medium italic leading-snug text-soft sm:text-2xl">
                Full-Stack Developer · AI Agents · Automation Engineer
              </p>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-[15.5px]">
                I build modern websites, scalable SaaS platforms, AI agents, TypeScript
                MCP servers, and smart business automations — shipping remotely from
                Pakistan.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="/work/"
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate('work');
                  }}
                  className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#D60044] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,1,79,0.42)] transition-all hover:-translate-y-0.5 hover:bg-[#B8003A]"
                >
                  Explore my work
                  <FiArrowRight size={15} aria-hidden="true" />
                </a>

                <a
                  href={SITE_DATA.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 bg-dark-100/70 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10"
                >
                  Download CV
                  <FiDownload size={15} aria-hidden="true" />
                </a>
              </div>

              {/* Social Icons */}
              <div
                className="mt-7 flex flex-wrap items-center gap-2.5"
                aria-label="Social profiles"
              >
                {HERO_SOCIALS.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-dark-100/75 text-soft transition-all hover:-translate-y-0.5 hover:border-[#FF014F] hover:bg-[#FF014F]/15 hover:text-accent-text"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Interactive 3D Voice Avatar Stage (Clear vertical gap below heading) */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <HeroAvatar />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Dual-Row Scrolling Marquee ── */}
      <Marquee />

      {/* ── SECTION 3: Minimal Work Archive CTA Strip (Projects live at /work/) ── */}
      <section
        aria-labelledby="work-archive-invite"
        className="relative w-full overflow-hidden border-b border-ink/[0.08] bg-dark py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                Work Archive · {String(PORTFOLIO_PROJECTS.length).padStart(2, '0')} Builds
              </p>
              <h2
                id="work-archive-invite"
                className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
              >
                All projects live in one{' '}
                <span className="italic text-accent-text">dedicated showcase</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Browse client SaaS dashboards like C17 Speed-to-Lead, AI agents like
                AI ResearchFlow, and full-stack MERN apps — complete with architecture
                breakdowns and outcomes.
              </p>

              {/* Jump directly to Work page filtered by category */}
              <div className="mt-7 flex flex-wrap gap-2">
                {PROJECT_FILTERS.map((cat) => {
                  const count =
                    cat === 'All'
                      ? PORTFOLIO_PROJECTS.length
                      : PORTFOLIO_PROJECTS.filter((p) => p.category === cat).length;
                  return (
                    <a
                      key={cat}
                      href="/work/"
                      onClick={(event) => {
                        event.preventDefault();
                        onNavigate('work', undefined, cat);
                      }}
                      className="focus-ring inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-ink/15 bg-dark-100/70 px-4 py-2 text-xs font-semibold text-soft transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10 hover:text-ink"
                    >
                      {cat}
                      <span className="font-mono text-[10.5px] text-accent-text">
                        {count}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <a
              href="/work/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('work');
              }}
              className="focus-ring group inline-flex items-center gap-4 rounded-full border border-[#FF014F]/45 bg-[#D60044] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_34px_rgba(255,1,79,0.38)] transition-all hover:-translate-y-0.5 hover:bg-[#B8003A]"
            >
              <span>Open Work Archive</span>
              <FiArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Clean Editorial About Snapshot (No bulky card grid!) ── */}
      <section
        aria-labelledby="about-snapshot-title"
        className="relative w-full overflow-hidden border-b border-ink/[0.08] bg-dark-100/40 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Clean Studio Portrait */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-ink/10 shadow-2xl shadow-black/40">
                <img
                  src="/assets/about-portrait.webp"
                  alt="Sohail Shabbir at his studio desk"
                  width={1040}
                  height={791}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center lg:aspect-[5/4]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#FF85AD]">
                      Full-Stack · AI · MCP
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {SITE_DATA.location}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#D60044] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    Remote
                  </span>
                </div>
              </div>
            </div>

            {/* Right Open Editorial Bio + Hairline Metrics Row */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                About Me
              </p>
              <h2
                id="about-snapshot-title"
                className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px]"
              >
                From Day 1 to production systems —{' '}
                <span className="italic text-accent-text">one commit at a time.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15.5px]">
                I&apos;m Sohail Shabbir, a BS Software Engineering student at IUB and
                former Software Engineer at Blizon Technologies. I combine MERN
                engineering, clean UI craft, TypeScript MCP servers, and AI
                automations to deliver real products for remote teams.
              </p>

              {/* Hairline Metrics Strip (No repetitive boxes!) */}
              <div className="mt-9 grid grid-cols-2 gap-y-6 border-y border-ink/10 py-6 sm:grid-cols-4 sm:divide-x sm:divide-ink/10">
                {HOME_STATS.map((stat, i) => (
                  <div
                    key={stat.label}
                    className={i > 0 ? 'sm:pl-6' : ''}
                  >
                    <p className="font-serif text-3xl font-bold text-accent-text sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="/about/"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate('about');
                }}
                className="focus-ring mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#D60044] px-7 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#B8003A]"
              >
                Read my story
                <FiArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5 & 6: Upgraded Interactive Capabilities + Process ── */}
      <CapabilitiesSection showProcess onNavigate={(route) => onNavigate(route)} />

      {/* ── SECTION 6.5: Latest Engineering Notes (Direct Internal Links for SEO) ── */}
      <section
        aria-labelledby="latest-blog-heading"
        className="relative w-full border-t border-ink/[0.08] bg-dark-100/35 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-ink/10 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
                Engineering Blog
              </p>
              <h2
                id="latest-blog-heading"
                className="mt-2 font-serif text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl lg:text-[2.2rem]"
              >
                Latest technical <span className="italic text-accent-text">writing</span>
              </h2>
            </div>
            <a
              href="/blog/"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('blog');
              }}
              className="focus-ring inline-flex items-center gap-2 text-sm font-semibold text-accent-text transition-all hover:gap-3"
            >
              View all articles
              <FiArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 pt-8 md:grid-cols-2">
            {BLOG_POSTS.slice(0, 2).map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between border-b border-ink/10 pb-6 md:border-b-0 md:pb-0"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    <span className="text-accent-text">{post.category}</span> · {post.readingTime}
                  </p>
                  <h3 className="mt-2.5 font-serif text-xl font-bold leading-snug text-ink sm:text-2xl">
                    <a
                      href={`/blog/${post.slug}/`}
                      onClick={(event) => {
                        event.preventDefault();
                        if (onSelectBlogPost) {
                          onSelectBlogPost(post.slug);
                        } else {
                          onNavigate('blog');
                        }
                      }}
                      className="focus-ring transition-colors hover:text-accent-text"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
                <a
                  href={`/blog/${post.slug}/`}
                  onClick={(event) => {
                    event.preventDefault();
                    if (onSelectBlogPost) {
                      onSelectBlogPost(post.slug);
                    } else {
                      onNavigate('blog');
                    }
                  }}
                  className="focus-ring mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-text transition-all hover:gap-3"
                >
                  Read article
                  <FiArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 7: Conversion CTA Banner ── */}
      <CtaBanner onNavigate={(route) => onNavigate(route)} />
    </>
  );
};

export default HomePage;
