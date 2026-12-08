import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import type { NavigateOptions, PageRoute } from './types/navigation';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Shaikh Salman Razmi | Digital Marketing Specialist Bangladesh',
  services: 'Digital Marketing Services | Social Media & Meta Ads – Salman Razmi',
  about: 'About Shaikh Salman Razmi | Digital Marketing Professional',
  contact: 'Contact Shaikh Salman Razmi | Digital Marketing Specialist',
  'not-found': '404 – Page Not Found | Shaikh Salman Razmi',
};

function parseHashRoute(): { page: PageRoute; sectionId?: string } {
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === '/') {
    return { page: 'home' };
  }

  const normalized = raw.startsWith('/') ? raw.slice(1) : raw;
  const [routePart, anchorPart] = normalized.split('#');

  if (routePart === 'services') {
    return { page: 'services', sectionId: anchorPart || undefined };
  }
  if (routePart === 'about') {
    return { page: 'about' };
  }
  if (routePart === 'contact') {
    return { page: 'contact' };
  }
  if (routePart.startsWith('service-')) {
    return { page: 'services', sectionId: routePart };
  }

  return { page: 'not-found' };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page);
  const [activeSectionId, setActiveSectionId] = useState<string | undefined>(initial.sectionId);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showToTop, setShowToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setActiveSectionId(next.sectionId);
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setScrollProgress(max > 0 ? doc.scrollTop / max : 0);
        setShowToTop(window.scrollY > 420);
        rafId = 0;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleNavigate = useCallback((page: PageRoute, options?: NavigateOptions) => {
    setCurrentPage(page);
    setActiveSectionId(options?.sectionId);
    if (options?.preselectedService !== undefined) {
      setPreselectedService(options.preselectedService);
    }

    const targetHash =
      page === 'home'
        ? '#/'
        : options?.sectionId
          ? `#/${page}#${options.sectionId}`
          : `#/${page}`;

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (!options?.sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#05080f] text-[#eaf2fb]">
      {/* Skip Link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#22d3ee] focus:px-4 focus:py-2 focus:font-bold focus:text-[#04121f]"
      >
        Skip to main content
      </a>

      {/* Top Scroll Progress Bar */}
      <div className="pointer-events-none fixed top-0 left-0 z-50 h-0.5 w-full" aria-hidden="true">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage activeSectionId={activeSectionId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && (
          <ContactPage
            preselectedService={preselectedService}
            onNavigate={handleNavigate}
            onShowToast={showToast}
          />
        )}
        {currentPage === 'not-found' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Back to top button */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#22d3ee]/40 bg-[#0b1322]/90 text-[#22d3ee] shadow-lg transition-all duration-200 hover:bg-[#101b2e] ${
          showToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 w-[min(92vw,460px)] -translate-x-1/2 rounded-xl border border-[#22d3ee]/40 bg-[#101b2e] px-5 py-3 text-center text-sm font-medium text-[#eaf2fb] shadow-2xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
