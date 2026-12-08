import { ArrowRight } from 'lucide-react';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface CtaBandProps {
  heading: string;
  accentHeading: string;
  description: string;
  buttonLabel: string;
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

export function CtaBand({
  heading,
  accentHeading,
  description,
  buttonLabel,
  onNavigate,
}: CtaBandProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1180px] px-5">
        <div
          className="rounded-3xl border border-sky-300/25 bg-[#0b1322] px-6 py-12 text-center md:px-14 md:py-16"
          style={{
            backgroundImage:
              'radial-gradient(600px 300px at 50% -20%, rgba(34, 211, 238, 0.16), transparent 70%)',
          }}
        >
          <h2 className="mx-auto max-w-2xl font-display text-2xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-4xl">
            {heading} <span className="gradient-text">{accentHeading}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#8ba1bd]">
            {description}
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a8f7ff] via-[#22d3ee] to-[#3b82f6] px-7 py-3.5 font-display text-sm font-bold whitespace-nowrap text-[#04121f] shadow-[0_8px_28px_rgba(34,211,238,0.22)] transition-transform duration-150 hover:-translate-y-0.5"
            >
              {buttonLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
