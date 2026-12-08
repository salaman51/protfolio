import { useEffect, useState, type FormEvent } from 'react';
import { Copy, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import {
  CONTACT_SERVICES,
  FORMSPREE_ENDPOINT,
  PROFILE,
  SOCIAL_LINKS,
} from '../data/portfolio';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface ContactPageProps {
  preselectedService?: string;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
  onShowToast: (message: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  service: string;
  message: string;
  honeypot: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactPage({
  preselectedService,
  onNavigate,
  onShowToast,
}: ContactPageProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    service: preselectedService || '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (current: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!current.name.trim()) next.name = 'Full name is required.';
    if (!current.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(current.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!current.subject.trim()) next.subject = 'Subject is required.';
    if (!current.service) next.service = 'Please select a service.';
    if (!current.message.trim()) next.message = 'Please share a few details about your project.';
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (values.honeypot) {
      onShowToast('Message sent. Thank you!');
      setValues({
        name: '',
        email: '',
        subject: '',
        service: '',
        message: '',
        honeypot: '',
      });
      return;
    }

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      onShowToast('Please check the highlighted fields.');
      return;
    }

    const summaryText = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nService: ${values.service}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;

    if (!FORMSPREE_ENDPOINT) {
      const mailSubject = encodeURIComponent(
        values.subject.trim() || `Project enquiry — ${values.service}`
      );
      const mailBody = encodeURIComponent(summaryText);
      window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
      setSubmittedPayload(summaryText);
      onShowToast('Opening your email app with the message pre-filled.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          service: values.service,
          message: values.message.trim(),
        }),
      });

      if (response.ok) {
        setSubmittedPayload(summaryText);
        setValues({
          name: '',
          email: '',
          subject: '',
          service: '',
          message: '',
          honeypot: '',
        });
        onShowToast('Message sent successfully. I will get back to you soon!');
      } else {
        onShowToast(`Submission failed. Please email ${PROFILE.email} directly.`);
      }
    } catch {
      onShowToast(`Network error. Please email ${PROFILE.email} directly.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload);
      onShowToast('Message details copied to clipboard.');
    } catch {
      onShowToast('Unable to copy automatically — please select and copy manually.');
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="border-b border-sky-300/15 bg-[#05080f] pt-12 pb-12 md:pt-16 md:pb-16">
        <div className="mx-auto max-w-[1180px] px-5">
          <nav className="text-xs text-[#8ba1bd]" aria-label="Breadcrumb">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-[#22d3ee] hover:underline"
            >
              Home
            </a>{' '}
            <span aria-hidden="true">/</span> Contact
          </nav>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-5xl">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#8ba1bd]">
            Have a project in mind or looking for a Digital Marketing Specialist to grow your
            business? Whether you need social media management, Facebook and Instagram Ads, content
            creation, Pinterest marketing, or a complete digital marketing strategy — available for
            freelance projects, remote opportunities, and collaborations worldwide.
          </p>
        </div>
      </section>

      {/* Contact Body */}
      <section className="py-16 md:py-24" aria-label="Contact details and form">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Contact Info Column */}
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
                Get In Touch
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#eaf2fb]">
                Contact <span className="gradient-text">information</span>
              </h2>

              <div className="mt-7 space-y-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-4 rounded-xl border border-sky-300/15 bg-[#0b1322] p-4 no-underline transition-all duration-150 hover:translate-x-1 hover:border-[#22d3ee]/40"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#22d3ee]/25 bg-[#22d3ee]/10 text-[#22d3ee]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs tracking-wider text-[#8ba1bd] uppercase">
                      Email Address
                    </span>
                    <span className="block truncate text-sm font-semibold text-[#eaf2fb] md:text-base">
                      {PROFILE.email}
                    </span>
                  </span>
                </a>

                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-sky-300/15 bg-[#0b1322] p-4 no-underline transition-all duration-150 hover:translate-x-1 hover:border-[#22d3ee]/40"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#22d3ee]/25 bg-[#22d3ee]/10 text-[#22d3ee]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wider text-[#8ba1bd] uppercase">
                      Phone / WhatsApp · Chat on WhatsApp
                    </span>
                    <span className="block text-sm font-semibold text-[#eaf2fb] tabular-nums md:text-base">
                      {PROFILE.phoneDisplay}
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-4 rounded-xl border border-sky-300/15 bg-[#0b1322] p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#22d3ee]/25 bg-[#22d3ee]/10 text-[#22d3ee]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs tracking-wider text-[#8ba1bd] uppercase">
                      Location
                    </span>
                    <span className="block text-sm font-semibold text-[#eaf2fb] md:text-base">
                      {PROFILE.location}
                    </span>
                  </span>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#8ba1bd]">
                Typical response time: within 24 hours. For urgent enquiries, WhatsApp is fastest.
              </p>
            </div>

            {/* Form Column */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-sky-300/15 bg-[#0b1322] p-6 md:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-[#eaf2fb]">
                    Full Name <span className="text-[#22d3ee]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Rahim Uddin"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#070d18] px-3.5 py-2.5 text-sm text-[#eaf2fb] placeholder:text-[#8ba1bd]/60 focus:border-[#22d3ee] focus:outline-none ${
                      errors.name ? 'border-[#ff8a8a]' : 'border-sky-300/15'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#ff8a8a]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#eaf2fb]">
                    Email Address <span className="text-[#22d3ee]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#070d18] px-3.5 py-2.5 text-sm text-[#eaf2fb] placeholder:text-[#8ba1bd]/60 focus:border-[#22d3ee] focus:outline-none ${
                      errors.email ? 'border-[#ff8a8a]' : 'border-sky-300/15'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#ff8a8a]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="block text-xs font-semibold text-[#eaf2fb]">
                  Subject <span className="text-[#22d3ee]">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="e.g. Facebook Ads for my clothing brand"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-1.5 w-full rounded-lg border bg-[#070d18] px-3.5 py-2.5 text-sm text-[#eaf2fb] placeholder:text-[#8ba1bd]/60 focus:border-[#22d3ee] focus:outline-none ${
                    errors.subject ? 'border-[#ff8a8a]' : 'border-sky-300/15'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-[#ff8a8a]" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="service" className="block text-xs font-semibold text-[#eaf2fb]">
                  Select a Service <span className="text-[#22d3ee]">*</span>
                </label>
                <select
                  id="service"
                  value={values.service}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, service: e.target.value }));
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  aria-invalid={Boolean(errors.service)}
                  className={`mt-1.5 w-full rounded-lg border bg-[#070d18] px-3.5 py-2.5 text-sm text-[#eaf2fb] focus:border-[#22d3ee] focus:outline-none ${
                    errors.service ? 'border-[#ff8a8a]' : 'border-sky-300/15'
                  }`}
                >
                  <option value="">Choose a service…</option>
                  {CONTACT_SERVICES.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-[#ff8a8a]" role="alert">
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="block text-xs font-semibold text-[#eaf2fb]">
                  Project Details <span className="text-[#22d3ee]">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your business, goals, budget range and timeline…"
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-[#070d18] px-3.5 py-2.5 text-sm text-[#eaf2fb] placeholder:text-[#8ba1bd]/60 focus:border-[#22d3ee] focus:outline-none ${
                    errors.message ? 'border-[#ff8a8a]' : 'border-sky-300/15'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#ff8a8a]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="company_website">Company website</label>
                <input
                  id="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) => setValues((prev) => ({ ...prev, honeypot: e.target.value }))}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-6 py-3.5 font-display text-sm font-bold text-[#04121f] transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {submitting ? 'Sending…' : 'Send Message'}
                <Send className="h-4 w-4" />
              </button>

              {submittedPayload && (
                <div className="mt-5 rounded-xl border border-[#22d3ee]/25 bg-[#22d3ee]/10 p-4">
                  <div className="flex items-start gap-2.5 text-sm text-[#eaf2fb]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
                    <div className="flex-1">
                      <p className="font-semibold">Enquiry prepared</p>
                      <p className="mt-1 text-xs text-[#8ba1bd]">
                        If your email client did not open automatically, copy the summary below and
                        send it to {PROFILE.email} or via WhatsApp.
                      </p>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-sky-300/20 bg-[#0b1322] px-3 py-1.5 text-xs font-semibold text-[#22d3ee] hover:border-[#22d3ee]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy Message Details
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-4 text-xs text-[#8ba1bd]">
                By sending this form you agree to be contacted about your enquiry. No newsletters,
                no spam — ever.
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
