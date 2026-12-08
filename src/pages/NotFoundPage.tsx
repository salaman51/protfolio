import type { NavigateOptions, PageRoute } from '../types/navigation';

interface NotFoundPageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-24 text-center md:py-32">
      <a
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('home');
        }}
        className="mb-6 inline-block"
        aria-label="Shaikh Salman Razmi — Home"
      >
        <img
          src="./assets/img/logo.png"
          alt="SR Logo"
          width={74}
          height={60}
          referrerPolicy="no-referrer"
          className="mx-auto h-14 w-auto"
        />
      </a>
      <p
        className="gradient-text font-display text-7xl font-bold tracking-tighter md:text-9xl"
        aria-hidden="true"
      >
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-[#eaf2fb] md:text-3xl">
        This page took an <span className="gradient-text">ad break</span>.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-base text-[#8ba1bd]">
        The link may be broken or the page may have moved. Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-6 py-3 font-display text-sm font-bold text-[#04121f]"
        >
          Back to Home
        </a>
        <a
          href="#/contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="inline-flex items-center justify-center rounded-full border border-sky-300/20 px-6 py-3 font-display text-sm font-semibold text-[#eaf2fb] hover:border-[#22d3ee]/50 hover:text-[#22d3ee]"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
