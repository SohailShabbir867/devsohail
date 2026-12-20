import { motion, useReducedMotion } from 'framer-motion';
import {
  FiArrowRight,
  FiCpu,
  FiLayers,
  FiRepeat,
  FiServer,
} from 'react-icons/fi';
import type { IconType } from 'react-icons';

interface Service {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: IconType;
}

const SERVICES: Service[] = [
  {
    number: '01',
    title: 'MERN & SaaS Products',
    description:
      'End-to-end web products — dashboards, portals, and multi-user platforms — built with React, Next.js, TypeScript, Node.js, and MongoDB.',
    deliverables: ['Product MVPs', 'Admin dashboards', 'Auth & billing flows'],
    icon: FiLayers,
  },
  {
    number: '02',
    title: 'AI Web Apps & Agents',
    description:
      'Practical AI features inside real products: research assistants, chat experiences, MCP servers, and agent workflows grounded in your data.',
    deliverables: ['AI agents', 'RAG & search', 'TypeScript MCP servers'],
    icon: FiCpu,
  },
  {
    number: '03',
    title: 'Business Automations',
    description:
      'Replace repetitive manual work with reliable automations that connect your tools, move data, and keep teams in sync.',
    deliverables: ['Workflow automation', 'Tool integrations', 'Notifications & reports'],
    icon: FiRepeat,
  },
  {
    number: '04',
    title: 'APIs & Integrations',
    description:
      'Clean REST APIs and third-party integrations with the authentication, validation, and documentation other developers can build on.',
    deliverables: ['REST API design', 'Payments & email', 'Real-time features'],
    icon: FiServer,
  },
];

const PROCESS = [
  {
    step: '01',
    title: 'Scope',
    description: 'We pin down the goal, users, and must-have features before building.',
  },
  {
    step: '02',
    title: 'Build',
    description: 'I ship in visible increments so you can review real screens, not promises.',
  },
  {
    step: '03',
    title: 'Polish',
    description: 'Responsive UI, accessibility, performance, and edge cases get a dedicated pass.',
  },
  {
    step: '04',
    title: 'Launch',
    description: 'Deployment, production checks, and a clean handover you can maintain.',
  },
];

const Services = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative w-full overflow-hidden bg-dark py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-[#FF014F]/[0.07] blur-[140px]"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-3xl lg:mb-14"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.26em] text-accent-text sm:text-sm">
            What I Do
          </p>
          <h2
            id="services-title"
            className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Services for <span className="text-accent-text">remote teams</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            From a first MVP to AI-powered automation, I build the product and
            the systems behind it — and I am available for remote client
            projects.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, margin: '-50px', amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-dark-100 p-6 transition-colors duration-300 hover:border-[#FF014F]/45 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF014F]/25 bg-[#FF014F]/10 text-accent-text">
                  <service.icon aria-hidden="true" size={22} />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-bold tracking-[0.2em] text-ink/50"
                >
                  {service.number}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">
                {service.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Includes">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-ink/10 bg-ink/[0.04] px-3 py-1.5 text-xs font-medium text-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 lg:mt-16">
          <h3 className="text-lg font-bold text-ink sm:text-xl">
            How I work
          </h3>
          <ol className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-ink/[0.08] bg-ink/[0.02] p-5"
              >
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-accent-text">
                  Step {item.step}
                </span>
                <h4 className="mt-2 font-bold text-ink">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
          <a
            href="#contact"
            className="focus-ring mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#D60044] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B8003A]"
          >
            Start a Project
            <FiArrowRight aria-hidden="true" size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
