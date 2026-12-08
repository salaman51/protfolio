import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PROFILE, SERVICES, SOCIAL_LINKS } from '../data/portfolio';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-300/15 bg-[#070d18]">
      <div className="mx-auto max-w-[1180px] px-5">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          {/* Brand summary */}
          <div>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 no-underline"
              aria-label="Shaikh Salman Razmi — Home"
            >
              <img
                src="./assets/img/logo.png"
                alt="SR Logo"
                width={44}
                height={36}
                referrerPolicy="no-referrer"
                className="h-9 w-auto shrink-0"
              />
              <div>
                <span className="block font-display text-base font-bold text-[#eaf2fb]">
                  {PROFILE.name}
                </span>
                <span className="block text-xs tracking-wide text-[#22d3ee]">
                  Digital Marketing Specialist
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-[#8ba1bd]">
              Helping businesses grow their online presence through strategic social media marketing,
              Meta Ads and creative content.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-300/15 bg-[#0b1322] text-[#8ba1bd] transition-colors hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                aria-label="Send an email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-300/15 bg-[#0b1322] text-[#8ba1bd] transition-colors hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
              >
                <Mail className="h-4 w-4" />
              </a>
              {SOCIAL_LINKS.facebook && (
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#8ba1bd] hover:text-[#22d3ee]"
                >
                  Facebook
                </a>
              )}
              {SOCIAL_LINKS.linkedin && (
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#8ba1bd] hover:text-[#22d3ee]"
                >
                  LinkedIn
                </a>
              )}
              {SOCIAL_LINKS.x && (
                <a
                  href={SOCIAL_LINKS.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#8ba1bd] hover:text-[#22d3ee]"
                >
                  X
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer quick links">
            <h2 className="mb-3.5 text-xs font-semibold tracking-widest text-[#8ba1bd] uppercase">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-[#8ba1bd] transition-colors hover:text-[#22d3ee]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="text-[#8ba1bd] transition-colors hover:text-[#22d3ee]"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-[#8ba1bd] transition-colors hover:text-[#22d3ee]"
                >
                  About Me
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-[#8ba1bd] transition-colors hover:text-[#22d3ee]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services">
            <h2 className="mb-3.5 text-xs font-semibold tracking-widest text-[#8ba1bd] uppercase">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#/services`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', { sectionId: service.id });
                    }}
                    className="text-[#8ba1bd] transition-colors hover:text-[#22d3ee]"
                  >
                    {service.title.replace(' &', '')}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="mb-3.5 text-xs font-semibold tracking-widest text-[#8ba1bd] uppercase">
              Get In Touch
            </h2>
            <ul className="space-y-2.5 text-sm text-[#8ba1bd]">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="break-all transition-colors hover:text-[#22d3ee]"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={PROFILE.phoneHref} className="transition-colors hover:text-[#22d3ee]">
                  {PROFILE.phoneDisplay} (Phone / WhatsApp)
                </a>
              </li>
              <li>{PROFILE.location}</li>
            </ul>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-4 py-2 font-display text-xs font-bold whitespace-nowrap text-[#04121f] transition-transform duration-150 hover:-translate-y-0.5"
            >
              Hire Me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-sky-300/10 py-5 text-xs text-[#8ba1bd]">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>
            {PROFILE.shortLocation} ·{' '}
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22d3ee] hover:underline"
            >
              Chat on WhatsApp
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
