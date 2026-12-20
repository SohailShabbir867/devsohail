import { FiArrowUp, FiArrowUpRight, FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import {
  NAV_ITEMS,
  SITE_DATA,
  SOCIAL_LINKS,
  type PageRoute,
} from '../data/constants';

interface FooterProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const Footer = ({ activeRoute, onNavigate }: FooterProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-[#FF014F]/20 bg-[#08080b] px-5 text-white sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#FF014F]/15 blur-[130px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl pb-24 pt-16 sm:pb-20 lg:pt-20">
        {/* Giant editorial CTA row */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#FF4D88]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              Got a project in mind?
            </p>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('contact');
              }}
              className="group mt-3 block font-serif text-5xl font-bold leading-none tracking-tight text-white transition-colors hover:text-[#FF4D88] sm:text-6xl lg:text-7xl"
            >
              Let&apos;s <span className="italic text-[#FF4D88]">talk.</span>
            </a>
          </div>

          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('contact');
            }}
            aria-label="Go to contact page"
            className="focus-ring inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#D60044] text-white shadow-[0_10px_32px_rgba(255,1,79,0.4)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#B8003A] sm:h-20 sm:w-20"
          >
            <FiArrowUpRight size={28} aria-hidden="true" />
          </a>
        </div>

        {/* 3-Column info grid */}
        <div className="grid gap-10 py-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('home');
              }}
              className="focus-ring inline-flex items-center gap-2.5 rounded-lg"
            >
              <img
                src="/assets/logo.png"
                alt="Dev Sohail Logo"
                width={38}
                height={38}
                className="h-9 w-9 object-contain drop-shadow-[0_0_14px_rgba(255,1,79,0.45)]"
              />
              <span className="text-xl font-bold tracking-tight text-white">
                {SITE_DATA.brandFirst}
                <span className="font-normal text-[#FF4D88]">
                  {SITE_DATA.brandSecond}
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Remote Full Stack Developer from Pakistan building scalable SaaS
              platforms, AI agents, TypeScript MCP servers, and automations.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { name: 'GitHub', href: SOCIAL_LINKS.github, icon: FaGithub },
                { name: 'LinkedIn', href: SOCIAL_LINKS.linkedin, icon: FaLinkedinIn },
                { name: 'WhatsApp', href: SOCIAL_LINKS.whatsapp, icon: FaWhatsapp },
                { name: 'Email', href: SOCIAL_LINKS.email, icon: FiMail },
              ].map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target={name === 'Email' ? undefined : '_blank'}
                  rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                  aria-label={name}
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-[#FF014F] hover:bg-[#FF014F]/15 hover:text-white"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
              Pages
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.route);
                    }}
                    aria-current={activeRoute === item.route ? 'page' : undefined}
                    className={`focus-ring rounded text-sm transition-colors ${
                      activeRoute === item.route
                        ? 'font-semibold text-[#FF4D88]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${SITE_DATA.email}`}
                  className="focus-ring break-all rounded transition-colors hover:text-[#FF4D88]"
                >
                  {SITE_DATA.email}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded transition-colors hover:text-[#FF4D88]"
                >
                  github.com/SohailShabbir867
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded transition-colors hover:text-[#FF4D88]"
                >
                  WhatsApp Direct ({SITE_DATA.phone})
                </a>
              </li>
              <li>
                <a
                  href={SITE_DATA.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring rounded transition-colors hover:text-[#FF4D88]"
                >
                  Download CV
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_DATA.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-medium text-white/75 transition-colors hover:border-[#FF014F]/60 hover:text-white"
          >
            Back to top
            <FiArrowUp size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
