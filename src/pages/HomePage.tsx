import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Clock,
  DollarSign,
  Eye,
  Handshake,
  Layers,
  Megaphone,
  PenTool,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  HIGHLIGHTS,
  PLATFORMS,
  PROCESS_STEPS,
  PROFILE,
  SERVICES,
  SOCIAL_LINKS,
  WHY_WORK_WITH_ME,
} from '../data/portfolio';
import { CtaBand } from '../components/CtaBand';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const SERVICE_ICONS = [Share2, Megaphone, PenTool, Sparkles, Layers];
const WHY_ICONS = [
  BarChart3,
  Target,
  PenTool,
  DollarSign,
  Eye,
  TrendingUp,
  Clock,
  Handshake,
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-14 md:pt-16 md:pb-20" aria-labelledby="hero-title">
        <div className="hero-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1180px] px-5">
          <div className="grid items-stretch gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wide text-[#22d3ee]">
                {PROFILE.shortLocation} <span aria-hidden="true">·</span> {PROFILE.availability}
              </p>

              <h1
                id="hero-title"
                className="mt-4 font-display text-4xl leading-[1.06] font-bold tracking-tight text-balance text-[#eaf2fb] sm:text-5xl lg:text-[3.5rem]"
              >
                Digital Marketing <span className="gradient-text">Specialist</span> in Bangladesh
              </h1>

              <p className="mt-4 font-display text-base font-medium text-[#8ba1bd] md:text-lg">
                {PROFILE.roleLine}
              </p>

              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#8ba1bd]">
                Hello, I&apos;m <strong className="font-semibold text-[#eaf2fb]">{PROFILE.name}</strong> —{' '}
                {PROFILE.heroLede}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-6 py-3 font-display text-sm font-bold whitespace-nowrap text-[#04121f] shadow-[0_8px_24px_rgba(34,211,238,0.22)] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  Hire Me
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex items-center justify-center rounded-full border border-sky-300/20 px-6 py-3 font-display text-sm font-semibold whitespace-nowrap text-[#eaf2fb] transition-colors duration-150 hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                >
                  Explore Services
                </a>

                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-sky-300/20 px-6 py-3 font-display text-sm font-semibold whitespace-nowrap text-[#eaf2fb] transition-colors duration-150 hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>

            {/* Right Portrait Column */}
            <div className="flex items-stretch justify-center lg:justify-end">
              <div className="relative aspect-square w-full max-w-[400px] overflow-hidden rounded-2xl border border-sky-300/25 bg-[#0b1322] shadow-[0_24px_64px_rgba(0,0,0,0.55)] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                {!imgError ? (
                  <img
                    src="./assets/img/portrait.jpg"
                    alt="Portrait of Shaikh Salman Razmi, digital marketing specialist"
                    width={1024}
                    height={1024}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1322] to-[#101b2e] p-8 text-center">
                    <Users className="h-12 w-12 text-[#22d3ee]" />
                    <p className="mt-3 font-display text-lg font-semibold text-[#eaf2fb]">
                      {PROFILE.name}
                    </p>
                    <p className="text-sm text-[#8ba1bd]">Digital Marketing Specialist</p>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05080f]/95 via-[#05080f]/75 to-transparent px-5 pb-4 pt-12">
                  <p className="font-display text-sm font-semibold text-[#eaf2fb]">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs text-[#8ba1bd]">
                    Digital Marketing Specialist <span aria-hidden="true">·</span> {PROFILE.shortLocation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Key Highlights Strip */}
          <dl
            className="mt-12 grid grid-cols-2 gap-6 border-t border-sky-300/15 pt-8 md:grid-cols-4"
            aria-label="Key career highlights"
          >
            {HIGHLIGHTS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium tracking-wider text-[#8ba1bd] uppercase">
                  {stat.label}
                </dt>
                <dd className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#eaf2fb] tabular-nums md:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Subtle Platform Marquee Divider */}
      <div
        className="overflow-hidden border-y border-sky-300/15 bg-[#070d18] py-3.5"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max gap-10">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10">
              {PLATFORMS.map((platform) => (
                <span
                  key={`${dup}-${platform}`}
                  className="flex items-center gap-10 font-display text-xs font-semibold tracking-widest whitespace-nowrap text-[#8ba1bd] uppercase"
                >
                  {platform}
                  <span className="text-[#22d3ee]">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Core Services Overview */}
      <section className="py-16 md:py-24" aria-labelledby="services-overview-title">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
              Core Services
            </p>
            <h2
              id="services-overview-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-4xl"
            >
              Strategic marketing, <span className="gradient-text">built to convert</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#8ba1bd]">
              Explore digital marketing services designed to grow your brand online — from targeted
              Meta Ads to scroll-stopping content creation.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <a
                  key={service.id}
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services', { sectionId: service.id });
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-sky-300/15 bg-[#0b1322] p-6 no-underline transition-all duration-200 hover:-translate-y-1 hover:border-[#22d3ee]/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#22d3ee]/25 bg-[#22d3ee]/10 text-[#22d3ee]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-semibold text-[#8ba1bd] tabular-nums">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-[#eaf2fb]">
                      {service.title} {service.accentWord}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8ba1bd]">
                      {service.shortDesc}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#22d3ee]">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </a>
              );
            })}

            {/* Custom Inquiry Card */}
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="group flex flex-col justify-between rounded-2xl border border-dashed border-sky-300/25 bg-[#101b2e]/70 p-6 no-underline transition-all duration-200 hover:-translate-y-1 hover:border-[#22d3ee]/50"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#22d3ee] uppercase">
                  Tailored Scope
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#eaf2fb]">
                  Need a custom strategy?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#8ba1bd]">
                  Custom digital marketing plans, campaign audits, and ongoing retainers tailored to
                  your goals and ad budget.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#22d3ee]">
                Discuss Your Project
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section
        className="border-y border-sky-300/15 bg-[#070d18] py-16 md:py-24"
        aria-labelledby="why-work-title"
      >
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
              Why Work With Me
            </p>
            <h2
              id="why-work-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-4xl"
            >
              Focused marketing, <span className="gradient-text">built for growth</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#8ba1bd]">
              Helping startups, small businesses, entrepreneurs, and established brands increase
              visibility and generate qualified leads.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_WORK_WITH_ME.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-sky-300/12 bg-[#0b1322] p-5 transition-colors duration-150 hover:border-[#22d3ee]/35"
                >
                  <Icon className="h-5 w-5 text-[#3b82f6]" />
                  <h3 className="mt-3.5 font-display text-base font-semibold text-[#eaf2fb]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#8ba1bd]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24" aria-labelledby="process-title">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
              How I Work
            </p>
            <h2
              id="process-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-4xl"
            >
              A simple, proven <span className="gradient-text">3-step process</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-sky-300/15 bg-[#0b1322] p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] font-display text-xs font-bold text-[#04121f] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#eaf2fb]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8ba1bd]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to"
        accentHeading="grow your business online?"
        description="Let's work together to develop effective digital marketing strategies that help your business reach the right audience and build a stronger online presence."
        buttonLabel="Let's Discuss Your Project"
        onNavigate={onNavigate}
      />
    </>
  );
}
