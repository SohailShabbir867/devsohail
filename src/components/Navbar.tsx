import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronRight, FiMoon, FiSun } from 'react-icons/fi';
import { NAV_ITEMS, SITE_DATA } from '../data/constants';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen]         = useState(false);
  const [scrolled, setScrolled]             = useState(false);
  const [activeSection, setActiveSection]   = useState('home');
  // Starts as 'dark' to match the prerendered HTML; synced from the
  // inline theme script on mount, so hydration never mismatches.
  const [theme, setTheme]                   = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    if (current === 'light' || current === 'dark') setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      window.localStorage.setItem('devsohail-theme', next);
    } catch {
      /* storage unavailable; theme still applies for this visit */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#faf7f8' : '#060608');
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.targetId);

    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom > 160) current = id;
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const scrollToTarget = () => {
      const element = document.getElementById(targetId);
      if (element) {
        const navOffset       = 72;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
        if (window.history.pushState) {
          window.history.pushState(null, '', `#${targetId}`);
        }
      }
    };

    isMenuOpen ? setTimeout(scrollToTarget, 120) : scrollToTarget();
  };

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || isMenuOpen
          ? 'bg-dark/95 backdrop-blur-xl shadow-2xl shadow-black/60 border-b border-ink/[0.08]'
          : 'bg-transparent'
      }`}
    >
      <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">

          {/* ── Left: Logo + DevSohail ── */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="relative z-10 flex items-center gap-2.5 group focus-ring rounded-lg"
          >
            <motion.img
              src="/assets/logo.png"
              alt="Dev Sohail — Sohail Shabbir Logo"
              width={40}
              height={40}
              whileHover={{ scale: 1.1, rotate: -4 }}
              transition={{ type: 'spring', stiffness: 340, damping: 18 }}
              className="w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-[0_0_14px_rgba(255,1,79,0.45)] group-hover:drop-shadow-[0_0_22px_rgba(255,1,79,0.75)] transition-all duration-300"
            />
            <span className="text-[19px] font-bold tracking-tight text-ink">
              {SITE_DATA.brandFirst}
              <span className="font-normal text-accent-text transition-colors duration-300 group-hover:text-accent-text">
                {SITE_DATA.brandSecond}
              </span>
            </span>
          </a>

          {/* ── Center: Signature Curved Crimson Top Tab (Desktop) ── */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-start justify-center absolute left-1/2 -translate-x-1/2 top-0 z-20"
          >
            <div className="relative flex items-center">
              {/* Left concave S-curve wing */}
              <svg
                width="36"
                height="52"
                viewBox="0 0 36 52"
                fill="none"
                aria-hidden="true"
                className="-mr-[1px] shrink-0 drop-shadow-[0_10px_24px_rgba(255,1,79,0.32)]"
              >
                <path d="M0 0 C16 0 14 52 36 52 L36 0 Z" fill="#B8003A" />
              </svg>

              {/* Center gradient bar */}
              <div
                className="h-[52px] px-3.5 xl:px-6 flex items-center gap-4 xl:gap-5 shadow-[0_10px_34px_rgba(255,1,79,0.4)]"
                style={{
                  background: 'linear-gradient(90deg, #B8003A 0%, #D60044 50%, #E60047 100%)',
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.targetId;

                  return (
                    <a
                      key={item.label}
                      href={`#${item.targetId}`}
                      onClick={(e) => handleNavClick(e, item.targetId)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group/nav relative py-1 text-[13px] xl:text-[13.5px] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap focus-ring rounded ${
                        isActive ? 'text-white font-semibold' : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive ? (
                        <motion.span
                          layoutId="activeNav"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-white"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        />
                      ) : (
                        <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-white/75 rounded-full group-hover/nav:w-full transition-all duration-300" />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Right concave S-curve wing */}
              <svg
                width="36"
                height="52"
                viewBox="0 0 36 52"
                fill="none"
                aria-hidden="true"
                className="-ml-[1px] shrink-0 drop-shadow-[0_10px_24px_rgba(255,1,79,0.32)]"
              >
                <path d="M36 0 C20 0 22 52 0 52 L0 0 Z" fill="#E60047" />
              </svg>
            </div>
          </nav>

          {/* ── Right: Let's Talk > Button + Circular Mobile Hamburger (matching Image 2) ── */}
          <div className="flex items-center gap-2.5 sm:gap-3 z-10">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'light'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-ink/[0.03] text-soft transition-colors duration-300 hover:border-[#FF014F]/60 hover:text-accent-text cursor-pointer"
            >
              {theme === 'dark' ? (
                <FiSun size={18} aria-hidden="true" />
              ) : (
                <FiMoon size={18} aria-hidden="true" />
              )}
            </button>
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(255,1,79,0.55)' }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[42px] text-[13.5px] font-semibold text-white rounded-md shadow-[0_4px_22px_rgba(255,1,79,0.4)] transition-all duration-300 ripple-btn hover-icon-reverse focus-ring"
              style={{
                background: 'linear-gradient(135deg, #B8003A 0%, #D60044 55%, #E60047 100%)',
              }}
            >
              <span>Let&apos;s Talk</span>
              <span className="icon-slide" aria-hidden="true">
                <FiChevronRight size={15} className="icon-primary stroke-[2.5]" />
                <FiChevronRight size={15} className="icon-secondary stroke-[2.5]" />
              </span>
            </motion.a>

            {/* Circular crimson mobile hamburger button (matching Image 2 mobile bar) */}
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="relative z-50 flex flex-col items-center justify-center w-11 h-11 lg:hidden gap-1.5 rounded-full bg-[#D60044] text-white shadow-[0_0_22px_rgba(255,1,79,0.52)] hover:bg-[#B8003A] transition-colors duration-200 cursor-pointer focus-ring"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {[
                isMenuOpen ? { rotate: 45,  y: 8 }  : { rotate: 0, y: 0 },
                isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 },
                isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 },
              ].map((anim, i) => (
                <motion.span
                  key={i}
                  animate={anim}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="block w-5 h-0.5 bg-white rounded-full"
                />
              ))}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile / Tablet Slide-down Drawer ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            id="mobile-navigation"
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-b lg:hidden bg-dark-100 border-ink/10 shadow-2xl shadow-black/90"
          >
            <div className="flex flex-col items-center px-6 pb-24 pt-6 space-y-2 sm:pb-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={`#${item.targetId}`}
                  onClick={(e) => handleNavClick(e, item.targetId)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`w-full text-center py-2.5 min-h-[44px] flex items-center justify-center text-base font-medium tracking-wide rounded-lg transition-colors duration-200 focus-ring ${
                    activeSection === item.targetId
                      ? 'text-accent-text font-semibold bg-[#FF014F]/10'
                      : 'text-soft hover:text-ink hover:bg-ink/[0.04]'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 }}
                className="inline-flex items-center justify-center gap-1.5 px-8 py-3 min-h-[44px] mt-3 text-sm font-semibold text-white rounded-full shadow-lg shadow-accent/35 hover-icon-reverse focus-ring"
                style={{
                  background: 'linear-gradient(135deg, #B8003A 0%, #D60044 55%, #E60047 100%)',
                }}
              >
                <span>Let&apos;s Talk</span>
                <span className="icon-slide" aria-hidden="true">
                  <FiChevronRight size={15} className="icon-primary" />
                  <FiChevronRight size={15} className="icon-secondary" />
                </span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
