import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useReducedMotion } from 'framer-motion';
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiDownload,
  FiLoader,
  FiMail,
  FiMapPin,
  FiSend,
} from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import {
  PROJECT_INQUIRY_TYPES,
  SITE_DATA,
  SOCIAL_LINKS,
} from '../data/constants';

type ContactField = 'name' | 'email' | 'message';
type ContactValues = Record<ContactField, string>;
type ContactErrors = Partial<Record<ContactField, string>>;
type SubmissionStatus = {
  type: 'idle' | 'sending' | 'success' | 'partial' | 'error';
  message: string;
};

const EMPTY_FORM: ContactValues = { name: '', email: '', message: '' };
const FIELD_LABELS: Record<ContactField, string> = {
  name: 'Your name',
  email: 'Your email',
  message: 'Your message',
};

const validateField = (field: ContactField, value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return `${FIELD_LABELS[field]} is required.`;
  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return 'Enter a valid email address.';
  }
  return '';
};

const ContactPage = () => {
  const shouldReduceMotion = useReducedMotion();
  const [projectType, setProjectType] = useState<string>(PROJECT_INQUIRY_TYPES[0]);
  const [values, setValues] = useState<ContactValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>({
    type: 'idle',
    message: '',
  });
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const fieldRefs = useRef<
    Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>
  >({ name: null, email: null, message: null });

  const updateField = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setStatus({ type: 'idle', message: '' });
    setErrors((current) =>
      current[field]
        ? { ...current, [field]: validateField(field, value) || undefined }
        : current,
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.type === 'sending') return;

    const nextErrors: ContactErrors = {};
    (Object.keys(FIELD_LABELS) as ContactField[]).forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) nextErrors[field] = error;
    });
    setErrors(nextErrors);
    setShowErrorSummary(true);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: 'idle', message: '' });
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    const {
      VITE_EMAILJS_SERVICE_ID: serviceId,
      VITE_EMAILJS_CONTACT_TEMPLATE_ID: contactTemplateId,
      VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID: autoReplyTemplateId,
      VITE_EMAILJS_PUBLIC_KEY: publicKey,
    } = import.meta.env;

    if (!serviceId || !contactTemplateId || !autoReplyTemplateId || !publicKey) {
      setStatus({
        type: 'error',
        message:
          'Email delivery is not configured yet. Please contact me through WhatsApp instead.',
      });
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const message = `[Project Type: ${projectType}]\n\n${values.message.trim()}`;

    setStatus({ type: 'sending', message: 'Sending your message…' });

    try {
      await emailjs.send(
        serviceId,
        contactTemplateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          message,
          to_email: SITE_DATA.email,
        },
        publicKey,
      );
    } catch (error) {
      console.error('EmailJS failed to deliver the contact message:', error);
      setStatus({
        type: 'error',
        message:
          'Your message could not be sent. Please try again or contact me through WhatsApp.',
      });
      return;
    }

    setValues(EMPTY_FORM);
    setErrors({});
    setShowErrorSummary(false);

    try {
      await emailjs.send(
        serviceId,
        autoReplyTemplateId,
        {
          to_name: name,
          email,
          to_email: email,
          from_name: SITE_DATA.name,
          reply_to: SITE_DATA.email,
          message,
        },
        publicKey,
      );
      setStatus({
        type: 'success',
        message: 'Your message was sent. A confirmation email is on its way.',
      });
    } catch (error) {
      console.error('EmailJS failed to send the contact confirmation:', error);
      setStatus({
        type: 'partial',
        message:
          'Your message was delivered, but the confirmation email could not be sent. I have your message and will follow up.',
      });
    }
  };

  const inputClassName =
    'mt-2 min-h-12 w-full rounded-xl border border-ink/15 bg-dark px-4 py-3 text-sm text-ink outline-none transition-all placeholder:text-ink/45 focus:border-[#FF014F] focus:ring-2 focus:ring-[#FF014F]/25 disabled:cursor-not-allowed disabled:opacity-60';

  const channels = [
    { label: 'WhatsApp', detail: SITE_DATA.phone, href: SOCIAL_LINKS.whatsapp, icon: FaWhatsapp, external: true },
    { label: 'Email', detail: SITE_DATA.email, href: `mailto:${SITE_DATA.email}`, icon: FiMail, external: false },
    { label: 'GitHub', detail: 'github.com/SohailShabbir867', href: SOCIAL_LINKS.github, icon: FaGithub, external: true },
    { label: 'LinkedIn', detail: 'Sohail Shabbir', href: SOCIAL_LINKS.linkedin, icon: FaLinkedinIn, external: true },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-dark pt-28 pb-24 lg:pt-36 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-[420px] w-[420px] rounded-full bg-[#FF014F]/15 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[380px] w-[380px] rounded-full bg-[#FF014F]/10 blur-[145px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Open Editorial Column: Title + Availability + Hairline Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent-text">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF014F]" aria-hidden="true" />
              Say Hello
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
              Let&apos;s build something{' '}
              <span className="italic text-accent-text">unforgettable.</span>
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[15.5px]">
              Available for remote client work across SaaS apps, AI agents, TypeScript
              MCP servers, and business automations. Reach out directly or send a
              scoped project brief.
            </p>

            {/* Availability Facts */}
            <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-soft">
              <span className="inline-flex items-center gap-2">
                <FiClock size={15} className="text-accent-text" aria-hidden="true" />
                Replies within a few hours
              </span>
              <span className="inline-flex items-center gap-2">
                <FiMapPin size={15} className="text-accent-text" aria-hidden="true" />
                Remote · UTC+5
              </span>
            </div>

            {/* Clean Hairline Channels List (Zero nested boxes!) */}
            <div className="mt-9 divide-y divide-ink/10 border-y border-ink/10">
              {channels.map(({ label, detail, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="focus-ring group flex items-center justify-between gap-4 py-4 transition-colors hover:text-accent-text"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-dark-100 text-accent-text transition-colors group-hover:border-[#FF014F] group-hover:bg-[#D60044] group-hover:text-white">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {label}
                      </span>
                      <span className="block break-all text-sm font-semibold text-ink group-hover:text-accent-text">
                        {detail}
                      </span>
                    </span>
                  </span>
                  <FiArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                  />
                </a>
              ))}
            </div>

            <a
              href={SITE_DATA.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 bg-dark-100 px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-[#FF014F]/60 hover:bg-[#FF014F]/10"
            >
              Download CV
              <FiDownload size={15} aria-hidden="true" />
            </a>
          </motion.div>

          {/* Right Form Surface */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-ink/10 bg-dark-100 p-6 shadow-2xl shadow-black/35 sm:p-10 lg:col-span-7"
          >
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-text">
              Project Inquiry
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
              Tell me about your build
            </h2>

            <form
              noValidate
              onSubmit={handleSubmit}
              aria-busy={status.type === 'sending'}
              className="mt-7 space-y-6"
            >
              {showErrorSummary && Object.keys(errors).length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="contact-error-title"
                  className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm status-error-text outline-none focus:ring-2 focus:ring-red-300"
                >
                  <h3 id="contact-error-title" className="font-semibold">
                    Please check the following fields:
                  </h3>
                  <ul className="mt-2 list-inside list-disc space-y-1">
                    {(Object.keys(errors) as ContactField[]).map((field) => (
                      <li key={field}>
                        <a
                          href={`#contact-${field}`}
                          onClick={(event) => {
                            event.preventDefault();
                            fieldRefs.current[field]?.focus();
                          }}
                          className="underline underline-offset-2"
                        >
                          {errors[field]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <fieldset>
                <legend className="text-sm font-semibold text-ink">
                  What do you need?
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROJECT_INQUIRY_TYPES.map((type) => {
                    const checked = projectType === type;
                    return (
                      <label
                        key={type}
                        className={`focus-within:ring-2 focus-within:ring-[#FF014F] inline-flex min-h-10 cursor-pointer items-center rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          checked
                            ? 'border-[#D60044] bg-[#D60044] text-white shadow-[0_6px_18px_rgba(255,1,79,0.35)]'
                            : 'border-ink/15 bg-dark text-soft hover:border-[#FF014F]/60 hover:text-ink'
                        }`}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={type}
                          checked={checked}
                          onChange={() => setProjectType(type)}
                          className="sr-only"
                        />
                        {type}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-ink">
                    Name <span className="text-accent-text">*</span>
                  </label>
                  <input
                    ref={(element) => {
                      fieldRefs.current.name = element;
                    }}
                    id="contact-name"
                    name="name"
                    type="text"
                    disabled={status.type === 'sending'}
                    placeholder="Your name"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    onBlur={() =>
                      setErrors((current) => ({
                        ...current,
                        name: validateField('name', values.name) || undefined,
                      }))
                    }
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClassName}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs status-error-text">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-ink">
                    Email <span className="text-accent-text">*</span>
                  </label>
                  <input
                    ref={(element) => {
                      fieldRefs.current.email = element;
                    }}
                    id="contact-email"
                    name="email"
                    type="email"
                    disabled={status.type === 'sending'}
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    onBlur={() =>
                      setErrors((current) => ({
                        ...current,
                        email: validateField('email', values.email) || undefined,
                      }))
                    }
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClassName}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs status-error-text">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-sm font-medium text-ink">
                  Tell me about your project <span className="text-accent-text">*</span>
                </label>
                <textarea
                  ref={(element) => {
                    fieldRefs.current.message = element;
                  }}
                  id="contact-message"
                  name="message"
                  rows={6}
                  disabled={status.type === 'sending'}
                  placeholder="What are we building, who is it for, and what timeline are you targeting?"
                  value={values.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  onBlur={() =>
                    setErrors((current) => ({
                      ...current,
                      message: validateField('message', values.message) || undefined,
                    }))
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClassName} min-h-36 resize-y`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs status-error-text">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status.type === 'sending'}
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D60044] px-8 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,1,79,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#B8003A] disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {status.type === 'sending' ? (
                  <FiLoader
                    aria-hidden="true"
                    className="animate-spin motion-reduce:animate-none"
                    size={16}
                  />
                ) : (
                  <FiSend aria-hidden="true" size={16} />
                )}
                {status.type === 'sending' ? 'Sending message…' : 'Send message'}
              </button>

              {status.message && status.type !== 'sending' && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live={status.type === 'error' ? 'assertive' : 'polite'}
                  className={`flex items-start gap-2 rounded-xl border p-3.5 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-500/10 status-success-text'
                      : status.type === 'partial'
                        ? 'border-amber-400/30 bg-amber-500/10 status-warning-text'
                        : 'border-red-400/30 bg-red-500/10 status-error-text'
                  }`}
                >
                  {status.type === 'success' ? (
                    <FiCheckCircle aria-hidden="true" className="mt-0.5 shrink-0" />
                  ) : (
                    <FiAlertCircle aria-hidden="true" className="mt-0.5 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
