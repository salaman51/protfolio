import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] border-b transition-colors duration-200 ${
        scrolled
          ? 'border-sky-300/15 bg-[#05080f]/95 backdrop-blur-md'
          : 'border-transparent bg-[#05080f]/75 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between gap-8 px-5">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-slate-100 no-underline"
          aria-label="Shaikh Salman Razmi — Home"
        >
          <img
            src="./assets/img/logo.png"
            alt="SR Logo"
            width={44}
            height={36}
            referrerPolicy="no-referrer"
            className="h-8 w-auto shrink-0 drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]"
          />
          <span className="font-display text-base font-bold tracking-tight whitespace-nowrap text-[#eaf2fb]">
            Shaikh Salman Razmi
          </span>
        </a>

        {/* Zone 2: 4 single-line text nav links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id === 'home' ? '' : item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#22d3ee] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-[#22d3ee]'
                    : 'text-[#8ba1bd] hover:text-[#eaf2fb]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu button) */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden items-center justify-center rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-5 py-2 font-display text-sm font-semibold whitespace-nowrap shrink-0 text-[#04121f] shadow-[0_6px_24px_rgba(34,211,238,0.2)] transition-transform duration-150 hover:-translate-y-0.5 md:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sky-300/15 bg-[#0b1322] text-[#eaf2fb] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down panel */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-b border-sky-300/15 bg-[#060b16]/98 px-5 pb-5 pt-3 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#/${item.id === 'home' ? '' : item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#22d3ee]/10 text-[#22d3ee]'
                      : 'text-[#eaf2fb] hover:bg-[#101b2e]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-5 py-3 font-display text-sm font-bold text-[#04121f]"
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
