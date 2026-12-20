import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import WhatsAppWidget from './components/WhatsAppWidget';
import { NAV_ITEMS, SITE_DATA, SOCIAL_LINKS } from './data/constants';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-dark min-h-screen">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#D60044] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">
          <Hero />
          <Portfolio />
          <Services />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Hobbies />
          <Contact />
        </main>
        <footer className="border-t border-[#FF014F]/20 bg-dark px-5 sm:px-6">
          <div className="mx-auto max-w-7xl pb-28 pt-8 sm:pb-24 lg:py-10">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <a
                href="#home"
                aria-label={`${SITE_DATA.name} home`}
                className="focus-ring flex items-center gap-2.5 rounded-lg"
              >
                <img
                  src="/assets/logo.png"
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain drop-shadow-[0_0_14px_rgba(255,1,79,0.4)]"
                />
                <span className="text-lg font-bold tracking-tight text-ink">
                  {SITE_DATA.brandFirst}
                  <span className="font-normal text-accent-text">
                    {SITE_DATA.brandSecond}
                  </span>
                </span>
              </a>

              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap justify-center gap-x-5 gap-y-3 md:justify-end"
              >
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.targetId}
                    href={`#${item.targetId}`}
                    className="focus-ring rounded text-xs font-medium text-muted transition-colors hover:text-accent-text sm:text-sm"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-ink/10 pt-5 text-center sm:flex-row sm:text-left">
              <p className="text-xs text-muted">
                © {new Date().getFullYear()} {SITE_DATA.name} · {SITE_DATA.jobTitle}. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-xs font-medium text-muted">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded transition-colors hover:text-accent-text"
                >
                  GitHub
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded transition-colors hover:text-accent-text"
                >
                  LinkedIn
                </a>
                <a
                  href="#home"
                  className="focus-ring rounded transition-colors hover:text-accent-text"
                >
                  Back to top
                </a>
              </div>
            </div>
          </div>
        </footer>
        <WhatsAppWidget />
      </div>
    </MotionConfig>
  );
}

export default App;
