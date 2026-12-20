import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { FiDownload, FiArrowDown, FiArrowRight, FiPlay, FiSquare } from 'react-icons/fi';
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from 'react-icons/fa';
import { SITE_DATA, ROLES, SOCIAL_LINKS } from '../data/constants';

const heroSocialLinks = [
  { name: 'LinkedIn',  href: SOCIAL_LINKS.linkedin,  icon: FaLinkedinIn },
  { name: 'GitHub',    href: SOCIAL_LINKS.github,    icon: FaGithub },
  { name: 'Instagram', href: SOCIAL_LINKS.instagram, icon: FaInstagram },
  { name: 'Facebook',  href: SOCIAL_LINKS.facebook,  icon: FaFacebookF },
  { name: 'WhatsApp',  href: SOCIAL_LINKS.whatsapp,  icon: FaWhatsapp },
];

/* ── Subtle floating particles in Reeni crimson ── */
const particles = [
  { size: 4, x: '12%', y: '24%', delay: 0 },
  { size: 3, x: '46%', y: '20%', delay: 1.1 },
  { size: 4, x: '34%', y: '80%', delay: 2.0 },
  { size: 3, x: '86%', y: '68%', delay: 0.8 },
  { size: 3, x: '60%', y: '14%', delay: 1.6 },
];

const INTRO_SCRIPT =
  "Hi, I'm Sohail Shabbir, a full-stack and MERN developer. I build SaaS platforms, AI web apps, AI agents, and business automations with React, Next.js, TypeScript, Node.js, and MongoDB. I'm available for remote client projects — scroll down to see my work, or tap Start a Project and let's build something great together.";

const Hero = () => {
  const [textIndex, setTextIndex]         = useState(0);
  const [displayedText, setDisplayedText] = useState(ROLES[0]);
  const [charIndex, setCharIndex]         = useState(ROLES[0].length);
  const shouldReduceMotion                = useReducedMotion();
  const [introState, setIntroState]       = useState<'idle' | 'speaking' | 'unavailable'>('idle');
  const introStateRef                     = useRef(introState);
  introStateRef.current                   = introState;

  /* Stop any introduction speech when the hero unmounts */
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const toggleIntroduction = () => {
    if (introStateRef.current === 'speaking') {
      window.speechSynthesis.cancel();
      setIntroState('idle');
      return;
    }
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') {
      setIntroState('unavailable');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(INTRO_SCRIPT);
    utterance.lang = 'en-US';
    utterance.rate = 1;
    utterance.pitch = 1;
    const englishVoice = window.speechSynthesis
      .getVoices()
      .find((voice) => voice.lang.toLowerCase().startsWith('en'));
    if (englishVoice) utterance.voice = englishVoice;
    utterance.onend = () => setIntroState('idle');
    utterance.onerror = (event) => {
      if (event.error !== 'canceled' && event.error !== 'interrupted') {
        setIntroState('unavailable');
      } else {
        setIntroState('idle');
      }
    };
    setIntroState('speaking');
    window.speechSynthesis.speak(utterance);
  };

  /* Zero-rerender 3D hover tilt for the portrait stage */
  const mouseX  = useMotionValue(0);
  const mouseY  = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  /* Typewriter role cycle */
  useEffect(() => {
    const currentRole = ROLES[textIndex];
    if (charIndex < currentRole.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + currentRole[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 65);
      return () => clearTimeout(timer);
    }

    const pauseTimer = setTimeout(() => {
      setCharIndex(0);
      setDisplayedText('');
      setTextIndex((prev) => (prev + 1) % ROLES.length);
    }, 2200);
    return () => clearTimeout(pauseTimer);
  }, [charIndex, textIndex]);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width - 0.5;
    const y    = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset       = 72;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
      if (window.history.pushState) {
        window.history.pushState(null, '', `#${sectionId}`);
      }
    }
  };

  return (
    <section
      id="home"
      aria-label="Sohail Shabbir — Full Stack Developer, AI agents and automation"
      className="relative w-full min-h-screen flex items-center bg-dark overflow-hidden"
    >
      {/* ── Architectural Dark Facets & Crimson Studio Lighting ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Diagonal dark studio glass facets */}
        <div
          className="absolute -inset-24 opacity-45"
          style={{
            background:
              'linear-gradient(118deg, transparent 20%, rgba(255,255,255,0.025) 20.5%, transparent 48%, rgba(255,255,255,0.02) 48.5%, transparent 75%)',
          }}
        />
        <div
          className="absolute -inset-24 opacity-40"
          style={{
            background:
              'linear-gradient(-42deg, transparent 30%, rgba(255,1,79,0.07) 55%, transparent 74%)',
          }}
        />

        {/* Top-left & bottom-left crimson flares */}
        <div
          className="absolute -top-20 -left-20 w-[340px] h-[340px] rounded-full blur-[100px] opacity-60 animate-glow-pulse"
          style={{ background: 'radial-gradient(circle, rgba(255,1,79,0.42) 0%, transparent 70%)' }}
        />
        <div
          className="hidden sm:block absolute top-[18%] -left-14 w-48 h-72 -rotate-[28deg] opacity-35 blur-sm"
          style={{ background: 'linear-gradient(135deg, rgba(255,1,79,0.6) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-24 -left-16 w-[300px] h-[300px] rounded-full blur-[95px] opacity-45"
          style={{ background: 'radial-gradient(circle, rgba(255,1,79,0.38) 0%, transparent 70%)' }}
        />

        {/* Top-right & bottom-right crimson flares */}
        <div
          className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-[115px] opacity-55"
          style={{ background: 'radial-gradient(circle, rgba(255,1,79,0.4) 0%, transparent 70%)' }}
        />
        <div
          className="hidden md:block absolute bottom-0 -right-12 w-64 h-72 rotate-[24deg] opacity-40 blur-[2px]"
          style={{
            background: 'linear-gradient(160deg, transparent 20%, rgba(255,1,79,0.5) 75%, rgba(255,59,123,0.28) 100%)',
          }}
        />

        {/* Top-right 6x4 dot matrix grid */}
        <div className="hidden md:grid grid-cols-6 gap-3 absolute top-28 right-8 lg:right-12 opacity-20">
          {Array.from({ length: 24 }).map((_, idx) => (
            <span key={idx} className="w-1 h-1 rounded-full bg-ink/75" />
          ))}
        </div>

        {/* Faint floating </> watermark */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-[18%] left-[48%] text-ink/[0.05] select-none"
        >
          <svg width="68" height="44" viewBox="0 0 68 44" fill="none">
            <path
              d="M22 10L8 22L22 34M46 10L60 22L46 34M38 6L30 38"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Faint tilted laptop with </> watermark */}
        <div className="hidden md:block absolute bottom-8 left-[38%] -translate-x-1/2 -rotate-[12deg] text-ink/[0.04] select-none">
          <svg width="200" height="144" viewBox="0 0 210 150" fill="none">
            <rect x="30" y="14" width="150" height="96" rx="10" stroke="currentColor" strokeWidth="4" />
            <path
              d="M84 50L70 62L84 74M126 50L140 62L126 74M111 45L99 79"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 118H198L186 132H24L12 118Z"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Ambient particles */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#FF014F]/60"
            style={{ width: p.size, height: p.size, left: p.x, top: p.y }}
            animate={shouldReduceMotion ? undefined : { y: [0, -10, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: 3.5 + p.delay, repeat: Infinity, ease: 'easeInOut', delay: p.delay }}
          />
        ))}
      </div>

      {/* ── Main Content Container ── */}
      <div className="relative z-10 w-full px-5 sm:px-6 mx-auto max-w-7xl lg:px-8 pt-24 pb-10 lg:py-24">
        <div className="grid items-center grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">

          {/* ── Left Column (Desktop First / Mobile Second, matching Reeni responsive layout) ── */}
          <div className="order-1 lg:col-span-6 flex flex-col justify-center text-left">

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold availability-text"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Available for remote client projects
            </motion.p>

            {/* Greeting & Identity Eyebrow */}
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mb-3 text-xs sm:text-sm font-display font-bold uppercase tracking-[0.26em] text-soft"
            >
              Sohail Shabbir <span className="text-accent-text">·</span> Dev Sohail
            </motion.p>

            {/* Primary SEO Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl xl:text-[58px] font-extrabold tracking-tight text-ink leading-[1.08]"
            >
              I build <span className="text-accent-text">SaaS, AI agents</span>
              <br />
              &amp; automations<span className="text-accent-text">.</span>
            </motion.h1>

            {/* Typewriter Role Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 mb-3 flex items-center gap-3 min-h-[2.25rem]"
            >
              <span className="inline-block w-7 h-[2px] rounded-full bg-[#FF014F] shrink-0" />
              <p
                className="text-base sm:text-lg md:text-xl font-semibold tracking-wide gradient-text"
                aria-label={ROLES.join(', ')}
              >
                <span aria-hidden="true">
                  {displayedText}
                  <span className="text-accent-text animate-pulse ml-0.5">|</span>
                </span>
              </p>
            </motion.div>

            {/* Concise, Human-Readable Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mb-7 max-w-xl text-sm sm:text-[15px] leading-relaxed text-muted"
            >
              I help startups and businesses build SaaS platforms, AI agents, and automations with React, Next.js, TypeScript, Node.js, and MongoDB. BS Software Engineering student at IUB Pakistan.
            </motion.p>

            {/* Two Side-by-Side Pill CTA Buttons with icon-reverse hover */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              {/* Primary client CTA */}
              <motion.button
                type="button"
                onClick={() => scrollToSection('contact')}
                whileHover={{ y: -2, boxShadow: '0 14px 38px rgba(255,1,79,0.55)' }}
                whileTap={{ scale: 0.97 }}
                className="ripple-btn hover-icon-reverse focus-ring cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[46px] text-sm font-semibold text-white rounded-full shadow-[0_8px_30px_rgba(255,1,79,0.4)] transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #B8003A 0%, #D60044 55%, #E60047 100%)',
                }}
              >
                <span>Start a Project</span>
                <span className="icon-slide" aria-hidden="true">
                  <FiArrowRight size={15} className="icon-primary" />
                  <FiArrowRight size={15} className="icon-secondary" />
                </span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollToSection('portfolio')}
                whileHover={{ y: -2, borderColor: 'rgba(255, 1, 79, 0.8)' }}
                whileTap={{ scale: 0.97 }}
                className="focus-ring cursor-pointer inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[46px] text-sm font-medium text-soft rounded-full border border-ink/20 bg-ink/[0.03] hover:bg-[#FF014F]/[0.08] hover:text-ink transition-all duration-300"
              >
                View My Work
              </motion.button>

              {/* Secondary CV link */}
              <motion.a
                href={SITE_DATA.cv}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="hover-icon-reverse focus-ring inline-flex items-center gap-2 px-2 py-3.5 min-h-[46px] text-sm font-medium text-soft underline decoration-[#FF014F]/60 underline-offset-4 transition-colors hover:text-ink"
              >
                <span>Download CV</span>
                <span className="icon-slide" aria-hidden="true">
                  <FiDownload size={15} className="icon-primary" />
                  <FiDownload size={15} className="icon-secondary" />
                </span>
              </motion.a>
            </motion.div>

            {/* Social Media Links Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-6 flex flex-wrap items-center gap-3"
              aria-label="Social media links"
            >
              {heroSocialLinks.map(({ name, href, icon: Icon }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${SITE_DATA.name} on ${name}`}
                  title={name}
                  whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="focus-ring flex items-center justify-center w-11 h-11 rounded-full border border-ink/15 bg-ink/[0.03] text-soft hover:border-[#FF014F] hover:bg-[#FF014F]/15 hover:text-accent-text hover:shadow-[0_0_22px_rgba(255,1,79,0.4)] transition-all duration-300"
                >
                  <Icon size={17} aria-hidden="true" />
                </motion.a>
              ))}
            </motion.div>

            <ul
              className="mt-7 flex flex-wrap gap-2"
              aria-label="Core technologies"
            >
              {['React.js', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AI Agents'].map(
                (technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1.5 text-xs font-medium text-soft"
                  >
                    {technology}
                  </li>
                ),
              )}
            </ul>

            {/* Bottom-left: Scroll to Explore | (↓) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="mt-8 lg:mt-10 flex items-center"
            >
              <button
                type="button"
                onClick={() => scrollToSection('portfolio')}
                className="group focus-ring cursor-pointer inline-flex items-center gap-4 text-xs sm:text-sm font-medium text-soft hover:text-ink transition-colors rounded-full py-1"
              >
                <span>Scroll to Explore</span>
                <span className="h-5 w-px bg-ink/20" aria-hidden="true" />
                <motion.span
                  animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-[#FF014F]/65 text-accent-text group-hover:bg-[#FF014F] group-hover:text-white group-hover:border-[#FF014F] group-hover:shadow-[0_0_20px_rgba(255,1,79,0.55)] transition-all duration-300"
                >
                  <FiArrowDown size={14} aria-hidden="true" />
                </motion.span>
              </button>
            </motion.div>
          </div>

          {/* ── Right Column (Centered Stage / Mobile Top First, matching Reeni layout + Glow & Hover) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:col-span-6 relative flex flex-col items-center justify-center"
          >
            <div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ perspective: 900 }}
              className="relative group w-full max-w-[280px] sm:max-w-[400px] lg:max-w-[490px] xl:max-w-[530px] flex items-center justify-center py-4 lg:py-6"
            >
              {/* ── Multi-layer Crimson Halo & Ambient Glow near Portrait ── */}
              <div
                aria-hidden="true"
                className="animate-halo-pulse absolute inset-4 rounded-full blur-[85px] bg-[#FF014F]/30 group-hover:bg-[#FF014F]/50 group-hover:blur-[95px] transition-all duration-500 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] rounded-full blur-[55px] opacity-65 group-hover:opacity-95 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,1,79,0.42) 0%, rgba(255,59,123,0.16) 52%, transparent 76%)',
                }}
              />

              {/* Subtle glowing orbital rings behind portrait */}
              <div
                aria-hidden="true"
                className="absolute w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] lg:w-[410px] lg:h-[410px] rounded-full border border-[#FF014F]/25 shadow-[0_0_45px_rgba(255,1,79,0.2)] group-hover:border-[#FF014F]/60 group-hover:shadow-[0_0_75px_rgba(255,1,79,0.45)] group-hover:scale-[1.03] transition-all duration-500 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute w-[310px] h-[310px] sm:w-[380px] sm:h-[380px] lg:w-[460px] lg:h-[460px] rounded-full border border-dashed border-ink/[0.08] group-hover:border-[#FF014F]/35 transition-colors duration-500 pointer-events-none animate-[spin_28s_linear_infinite]"
              />

              {/* ── Layered Display Typography Flanking Neck/Shoulders (matching Reeni reference) ── */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[35%] -translate-y-1/2 z-0 flex items-center justify-center gap-24 sm:gap-32 lg:gap-40 pointer-events-none select-none"
              >
                <span className="font-display font-bold uppercase tracking-[0.06em] text-[30px] sm:text-[42px] lg:text-[50px] text-ink/80 group-hover:text-ink group-hover:-translate-x-1 transition-all duration-500 whitespace-nowrap drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                  FULL
                </span>
                <span className="font-display font-bold uppercase tracking-[0.06em] text-[30px] sm:text-[42px] lg:text-[50px] text-ink/80 group-hover:text-ink group-hover:translate-x-1 transition-all duration-500 whitespace-nowrap drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                  STACK
                </span>
              </div>

              {/* ── Interactive Tilting Portrait Image ── */}
              <motion.div
                style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
                className="relative z-10 w-full flex justify-center"
              >
                <button
                  type="button"
                  onClick={toggleIntroduction}
                  aria-pressed={introState === 'speaking'}
                  aria-label={
                    introState === 'speaking'
                      ? 'Stop my spoken introduction'
                      : 'Click to hear my introduction'
                  }
                  title={
                    introState === 'speaking'
                      ? 'Stop introduction'
                      : 'Click to hear my introduction'
                  }
                  className="focus-ring group/intro relative block w-full cursor-pointer rounded-[2rem]"
                >
                  {introState === 'speaking' && !shouldReduceMotion && (
                    <>
                      <span
                        aria-hidden="true"
                        className="intro-ring pointer-events-none absolute left-1/2 top-[38%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FF014F]/50 sm:h-72 sm:w-72"
                      />
                      <span
                        aria-hidden="true"
                        className="intro-ring intro-ring-delay pointer-events-none absolute left-1/2 top-[38%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF014F]/40 sm:h-72 sm:w-72"
                      />
                    </>
                  )}
                <img
                  src="/assets/hero-portrait.webp"
                  alt="Portrait of Sohail Shabbir, Full Stack Developer"
                  title="Sohail Shabbir | Full Stack Developer, AI Agents and Automation"
                  width={516}
                  height={483}
                  loading="eager"
                  decoding="sync"
                  {...({ fetchpriority: 'high' } as Record<string, string>)}
                  style={{
                    WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                    maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  }}
                  className="mx-auto w-[88%] sm:w-[90%] lg:w-[92%] h-auto max-h-[300px] sm:max-h-[460px] lg:max-h-[540px] object-contain object-bottom select-none transition-all duration-500 group-hover:scale-[1.03] drop-shadow-[0_0_28px_rgba(255,1,79,0.3)] group-hover:drop-shadow-[0_0_48px_rgba(255,1,79,0.55)]"
                />
                  <span className="absolute bottom-14 left-1/2 z-30 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#D60044] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_28px_rgba(214,0,68,0.45)] transition-transform duration-300 group-hover/intro:scale-105 sm:bottom-16 sm:text-sm">
                    {introState === 'speaking' ? (
                      <>
                        <span className="flex h-3.5 items-center gap-[3px]" aria-hidden="true">
                          {[0, 1, 2, 3].map((bar) => (
                            <span
                              key={bar}
                              className={`w-[3px] rounded-full bg-white ${shouldReduceMotion ? 'h-2.5' : 'intro-bar h-3.5'}`}
                              style={shouldReduceMotion ? undefined : { animationDelay: `${bar * 0.14}s` }}
                            />
                          ))}
                        </span>
                        Stop introduction
                        <FiSquare size={12} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <FiPlay size={13} aria-hidden="true" />
                        Click to hear my introduction
                      </>
                    )}
                  </span>
                </button>
              </motion.div>

              {/* ── Outlined Foreground Watermark Across Lower Torso (matching Reeni reference) ── */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-3 sm:bottom-5 z-20 flex justify-center pointer-events-none select-none"
              >
                <span className="font-display font-bold uppercase tracking-[0.04em] text-[24px] sm:text-[33px] lg:text-[40px] text-outline-hero group-hover:text-outline-accent group-hover:translate-y-0.5 transition-all duration-500 whitespace-nowrap">
                  FULL STACK DEVELOPER
                </span>
              </div>
            </div>
            <div aria-live="polite" className="relative z-10 mx-auto mt-2 w-full max-w-md px-2 text-center lg:min-h-[4.5rem]">
              {introState === 'speaking' && (
                <p className="rounded-2xl border border-ink/10 bg-dark-100/80 px-4 py-3 text-xs leading-relaxed text-soft backdrop-blur sm:text-sm">
                  {INTRO_SCRIPT}
                </p>
              )}
              {introState === 'unavailable' && (
                <p className="rounded-2xl border border-ink/10 bg-dark-100/80 px-4 py-3 text-xs leading-relaxed text-soft backdrop-blur sm:text-sm">
                  Spoken introduction isn&apos;t available in this browser — but the short version is: {INTRO_SCRIPT}
                </p>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
