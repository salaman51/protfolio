import { useEffect, useState } from 'react';
import { ArrowRight, Check, Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS, SERVICES } from '../data/portfolio';
import { CtaBand } from '../components/CtaBand';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface ServicesPageProps {
  activeSectionId?: string;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'social', label: 'Social Media' },
  { id: 'ads', label: 'Meta Ads' },
  { id: 'content', label: 'Content' },
  { id: 'pinterest', label: 'Pinterest' },
  { id: 'x', label: 'X (Twitter)' },
] as const;

export function ServicesPage({ activeSectionId, onNavigate }: ServicesPageProps) {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]['id']>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    if (activeSectionId) {
      setFilter('all');
      requestAnimationFrame(() => {
        const el = document.getElementById(activeSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }, [activeSectionId]);

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((s) => s.category === filter);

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
            <span aria-hidden="true">/</span> Services
          </nav>

          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-5xl">
            Digital Marketing Services to <span className="gradient-text">Grow Your Business</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#8ba1bd]">
            Looking for a reliable Digital Marketing Specialist to grow your business online? I
            offer strategic digital marketing solutions designed to improve brand visibility,
            increase audience engagement, reach potential customers, and strengthen your online
            presence — from social media management and Meta advertising to content creation and
            Pinterest marketing.
          </p>

          {/* Interactive Service Filter Tabs */}
          <div
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-xl border border-sky-300/15 bg-[#0b1322] p-1.5"
            role="tablist"
            aria-label="Filter services by specialty"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#22d3ee] text-[#04121f]'
                      : 'text-[#8ba1bd] hover:bg-[#101b2e] hover:text-[#eaf2fb]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="py-14 md:py-20" aria-label="Service specifications">
        <div className="mx-auto max-w-[1180px] space-y-6 px-5">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="scroll-mt-24 rounded-2xl border border-sky-300/15 bg-[#0b1322] p-6 transition-colors duration-150 hover:border-[#22d3ee]/35 md:p-9"
            >
              <div className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-8">
                <div className="font-display text-2xl font-bold text-[#22d3ee] tabular-nums">
                  {service.number}.
                </div>

                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2
                        id={`${service.id}-title`}
                        className="font-display text-2xl font-bold tracking-tight text-[#eaf2fb]"
                      >
                        {service.title}{' '}
                        <span className="gradient-text">{service.accentWord}</span>
                      </h2>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#8ba1bd] md:text-base">
                        {service.tagline}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', { preselectedService: service.selectValue })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#22d3ee]/35 bg-[#22d3ee]/10 px-4 py-2 font-display text-xs font-semibold whitespace-nowrap shrink-0 text-[#22d3ee] transition-colors hover:bg-[#22d3ee] hover:text-[#04121f]"
                    >
                      Inquire About Service
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <ul className="mt-6 grid gap-x-8 gap-y-2.5 border-t border-sky-300/10 pt-5 sm:grid-cols-2">
                    {service.offers.map((offer) => (
                      <li
                        key={offer}
                        className="flex items-start gap-2.5 text-sm text-[#d4e4f7]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
                        <span>{offer}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        className="border-y border-sky-300/15 bg-[#070d18] py-16 md:py-24"
        aria-labelledby="faq-title"
      >
        <div className="mx-auto max-w-[880px] px-5">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">FAQ</p>
            <h2
              id="faq-title"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#eaf2fb] md:text-4xl"
            >
              Questions <span className="gradient-text">answered</span>
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-sky-300/15 bg-[#0b1322]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#eaf2fb] transition-colors hover:text-[#22d3ee]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#22d3ee]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#22d3ee]" />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      role="region"
                      className="border-t border-sky-300/10 px-5 py-4 text-sm leading-relaxed text-[#8ba1bd]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to Grow Your"
        accentHeading="Business Online?"
        description="Let's work together to develop effective digital marketing strategies that help your business reach the right audience and build a stronger online presence."
        buttonLabel="Let's Discuss Your Project"
        onNavigate={onNavigate}
      />
    </>
  );
}
