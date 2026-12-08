import { useState } from 'react';
import { Users } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE } from '../data/portfolio';
import { CtaBand } from '../components/CtaBand';
import type { NavigateOptions, PageRoute } from '../types/navigation';

interface AboutPageProps {
  onNavigate: (page: PageRoute, options?: NavigateOptions) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [imgError, setImgError] = useState(false);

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
            <span aria-hidden="true">/</span> About Me
          </nav>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-5xl">
            About <span className="gradient-text">{PROFILE.name}</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#8ba1bd]">
            Digital Marketing Specialist from {PROFILE.location} — helping brands build awareness,
            engage audiences and generate customers since 2023.
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-16 md:py-24" aria-labelledby="bio-title">
        <div className="mx-auto max-w-[1180px] px-5">
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <figure className="overflow-hidden rounded-2xl border border-sky-300/25 bg-[#0b1322] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {!imgError ? (
                <img
                  src="./assets/img/portrait.jpg"
                  alt="Illustrated portrait of Shaikh Salman Razmi, digital marketing specialist"
                  width={900}
                  height={900}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-square w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-square w-full flex-col items-center justify-center bg-[#0b1322] p-8 text-center">
                  <Users className="h-12 w-12 text-[#22d3ee]" />
                  <p className="mt-3 font-display text-base font-semibold text-[#eaf2fb]">
                    {PROFILE.name}
                  </p>
                </div>
              )}
            </figure>

            <div>
              <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
                Who I Am
              </p>
              <h2
                id="bio-title"
                className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#eaf2fb] md:text-4xl"
              >
                Passionate about growth, <span className="gradient-text">obsessed with results</span>
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#8ba1bd]">
                {PROFILE.bioParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              {/* Clean surface-contrasted mission block (no thick left border) */}
              <div className="mt-7 rounded-2xl border border-[#22d3ee]/25 bg-[#22d3ee]/8 p-5">
                <p className="font-display text-xs font-semibold tracking-wider text-[#22d3ee] uppercase">
                  My Professional Mission
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#eaf2fb]">{PROFILE.mission}</p>
              </div>

              {/* Clean unboxed typographic skills grid (no static pill capsules) */}
              <div className="mt-7 border-t border-sky-300/15 pt-5">
                <p className="text-xs font-semibold tracking-wider text-[#8ba1bd] uppercase">
                  Core Competencies
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#eaf2fb] sm:grid-cols-3">
                  {PROFILE.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <span className="text-[#22d3ee]" aria-hidden="true">
                        ·
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        className="border-y border-sky-300/15 bg-[#070d18] py-16 md:py-24"
        aria-labelledby="exp-title"
      >
        <div className="mx-auto max-w-[1180px] px-5">
          <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
            Professional Experience
          </p>
          <h2
            id="exp-title"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#eaf2fb] md:text-4xl"
          >
            Where I&apos;ve been <span className="gradient-text">doing the work</span>
          </h2>

          <div className="mt-8 space-y-6">
            {EXPERIENCE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-sky-300/15 bg-[#0b1322] p-6 md:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#eaf2fb]">{item.title}</h3>
                  <span className="text-sm font-medium text-[#22d3ee] tabular-nums">
                    {item.meta}
                  </span>
                </div>
                {item.bullets && (
                  <ul className="mt-5 grid gap-2 border-t border-sky-300/10 pt-5 text-sm text-[#8ba1bd] sm:grid-cols-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="text-[#22d3ee]" aria-hidden="true">
                          ·
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 md:py-24" aria-labelledby="edu-title">
        <div className="mx-auto max-w-[1180px] px-5">
          <p className="text-xs font-semibold tracking-widest text-[#22d3ee] uppercase">
            Education
          </p>
          <h2
            id="edu-title"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#eaf2fb] md:text-4xl"
          >
            Academic <span className="gradient-text">background</span>
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.title}
                className="rounded-2xl border border-sky-300/15 bg-[#0b1322] p-6"
              >
                <h3 className="font-display text-base font-semibold text-[#eaf2fb]">{edu.title}</h3>
                <p className="mt-1.5 text-sm text-[#8ba1bd]">{edu.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Let's build your"
        accentHeading="digital presence"
        description="Open to freelance projects, remote opportunities and collaborations with businesses worldwide."
        buttonLabel="Work With Me"
        onNavigate={onNavigate}
      />
    </>
  );
}
