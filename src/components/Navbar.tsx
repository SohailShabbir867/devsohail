import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronRight, FiMoon, FiSun } from 'react-icons/fi';
import { NAV_ITEMS, SITE_DATA, type PageRoute } from '../data/constants';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const Navbar = ({ activeRoute, onNavigate }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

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
      /* storage unavailable */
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

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
  ) => {
    event.preventDefault();
    setIsMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-0 z-50 bg-transparent">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-[76px]">
          {/* Left: Brand Lockup */}
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, 'home')}
            className="focus-ring pointer-events-auto group relative z-10 flex items-center gap-2.5 rounded-xl"
          >
            <img
              src="/assets/logo.png"
              alt="Dev Sohail Logo"
              width={38}
              height={38}
              className="h-9 w-9 object-contain drop-shadow-[0_0_14px_rgba(255,1,79,0.45)] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-ink">
              {SITE_DATA.brandFirst}
              <span className="italic text-accent-text">{SITE_DATA.brandSecond}</span>
              <span className="text-accent-text">.</span>
            </span>
          </a>

          {/* ── Center: Signature Curved Crimson Top Tab (Desktop) ── */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto absolute left-1/2 top-0 z-20 hidden -translate-x-1/2 items-start justify-center lg:flex"
          >
            <div className="relative flex items-center">
              {/* Left concave S-curve wing */}
              <svg
                width="36"
                height="54"
                viewBox="0 0 36 54"
                fill="none"
                aria-hidden="true"
                className="-mr-[1px] shrink-0 drop-shadow-[0_10px_24px_rgba(255,1,79,0.34)]"
              >
                <path d="M0 0 C16 0 14 54 36 54 L36 0 Z" fill="#B8003A" />
              </svg>

              {/* Center gradient bar holding current 4 links only */}
              <div
                className="flex h-[54px] items-center gap-6 px-6 shadow-[0_10px_34px_rgba(255,1,79,0.42)] xl:gap-8 xl:px-8"
                style={{
                  background:
                    'linear-gradient(90deg, #B8003A 0%, #D60044 50%, #E60047 100%)',
                }}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <a
                      key={item.route}
                      href={item.href}
                      onClick={(event) => handleNavClick(event, item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`focus-ring group/nav relative whitespace-nowrap rounded py-1 text-[13.5px] tracking-wide transition-colors duration-200 ${
                        isActive
                          ? 'font-bold text-white'
                          : 'font-medium text-white/90 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive ? (
                        <motion.span
                          layoutId="activeNavTabLine"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-white"
                        />
                      ) : (
                        <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-white/80 transition-all duration-300 group-hover/nav:w-full" />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Right concave S-curve wing */}
              <svg
                width="36"
                height="54"
                viewBox="0 0 36 54"
                fill="none"
                aria-hidden="true"
                className="-ml-[1px] shrink-0 drop-shadow-[0_10px_24px_rgba(255,1,79,0.34)]"
              >
                <path d="M36 0 C20 0 22 54 0 54 L0 0 Z" fill="#E60047" />
              </svg>
            </div>
          </nav>

          {/* Right: Theme Toggle + Let's Talk + Mobile Hamburger */}
          <div className="pointer-events-auto z-10 flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'light'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-dark-100/70 text-soft backdrop-blur transition-colors duration-300 hover:border-[#FF014F]/60 hover:text-accent-text sm:h-11 sm:w-11"
            >
              {theme === 'dark' ? (
                <FiSun size={18} aria-hidden="true" />
              ) : (
                <FiMoon size={18} aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, 'contact')}
              className="focus-ring hover-icon-reverse hidden min-h-[42px] items-center gap-1.5 rounded-full bg-[#D60044] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_24px_rgba(255,1,79,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8003A] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <span className="icon-slide" aria-hidden="true">
                <FiChevronRight size={15} className="icon-primary stroke-[2.5]" />
                <FiChevronRight size={15} className="icon-secondary stroke-[2.5]" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="focus-ring relative z-50 flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full bg-[#D60044] text-white shadow-[0_0_20px_rgba(255,1,79,0.45)] transition-colors hover:bg-[#B8003A] sm:h-11 sm:w-11 lg:hidden"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {[
                isMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 },
                isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 },
                isMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 },
              ].map((anim, i) => (
                <motion.span
                  key={i}
                  animate={anim}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="block h-0.5 w-5 rounded-full bg-white"
                />
              ))}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            id="mobile-navigation"
            className="pointer-events-auto max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-t border-ink/10 bg-dark-100 shadow-2xl shadow-black/60 lg:hidden"
          >
            <div className="flex flex-col gap-1.5 px-5 py-5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`focus-ring flex min-h-[46px] w-full items-center rounded-xl px-4 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FF014F]/10 font-semibold text-accent-text'
                        : 'text-soft hover:bg-ink/[0.05] hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, 'contact')}
                className="focus-ring mt-2 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#D60044] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_22px_rgba(255,1,79,0.35)] hover:bg-[#B8003A]"
              >
                <span>Let&apos;s Talk</span>
                <FiChevronRight size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
