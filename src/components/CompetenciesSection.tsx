import { useState } from 'react';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import {
  COMPETENCIES,
  CREDENTIALS,
  EDUCATION,
  type CredentialItem,
} from '../data/profileData';
import { filterCompetencies, type CompetencyFilter } from '../utils/portfolioLogic';

interface CompetenciesSectionProps {
  onSelectCredential: (credential: CredentialItem) => void;
}

const FILTER_TABS: { id: CompetencyFilter; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'networking', label: 'Networking' },
  { id: 'systems', label: 'Systems & Infra' },
  { id: 'leadership', label: 'Leadership' },
];

const ACCENT_CLASS = {
  blue: 'card-accent-blue',
  teal: 'card-accent-teal',
  amber: 'card-accent-amber',
  slate: 'card-accent-slate',
} as const;

const BULLET_COLOR = {
  blue: 'bg-blue-600',
  teal: 'bg-teal-600',
  amber: 'bg-amber-500',
  slate: 'bg-slate-700',
} as const;

export function CompetenciesSection({ onSelectCredential }: CompetenciesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CompetencyFilter>('all');

  const visibleCompetencies = filterCompetencies(COMPETENCIES, activeFilter);
  const certifications = CREDENTIALS.filter((item) => item.category === 'certification');
  const teachingTracks = CREDENTIALS.filter((item) => item.category === 'teaching');

  return (
    <section id="competencies" className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Segmented Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-teal-700">
              02 · Skills, Certifications &amp; Education
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Certified Expertise Across Routing, Systems &amp;{' '}
              <span className="text-blue-700">Leadership.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter core competencies"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white p-1 shadow-xs"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                    selected
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Core Competency Cards */}
        <div
          data-testid="competency-grid"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCompetencies.map((item) => (
            <article
              key={item.id}
              className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)] ${ACCENT_CLASS[item.accent]}`}
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-xs font-semibold text-blue-700">
                  {item.domainLabel}
                </span>
                <span className="text-slate-400 tabular-nums">
                  {item.capabilities.length} capabilities
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                {item.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-[13px] font-medium text-slate-700">
                    <span
                      aria-hidden="true"
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${BULLET_COLOR[item.accent]}`}
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Side-by-Side Certifications + Academic Qualifications */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Industry Certifications & Academy Courses Taught */}
          <div className="card-accent-blue relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)] lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Industry Certifications
                </h3>
                <p className="text-xs text-slate-500">
                  Click any credential or teaching track to inspect covered scope
                </p>
              </div>
            </div>

            {/* Official Certifications */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {certifications.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectCredential(cert)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-colors duration-150 hover:border-blue-300 hover:bg-blue-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
                        {cert.code}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="mt-2 font-display text-sm font-bold text-slate-900">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {cert.shortSummary}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Technical Courses Taught at Bdcalling Academy */}
            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="font-mono text-xs font-semibold text-slate-500">
                Courses Taught · Bdcalling Academy (Part-Time Instructor)
              </p>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {teachingTracks.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectCredential(track)}
                    className="group cursor-pointer rounded-xl border border-slate-200/80 bg-white p-3.5 text-left transition-colors duration-150 hover:border-teal-300 hover:bg-teal-50/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[11px] font-semibold text-teal-700">
                        {track.code}
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-slate-400 group-hover:text-teal-700"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 font-display text-xs font-bold text-slate-900">
                      {track.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                      {track.shortSummary}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Academic Qualifications */}
          <div className="card-accent-amber relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)] lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Academic Qualifications
                  </h3>
                  <p className="text-xs text-slate-500">
                    Computer Science &amp; Telecommunication Engineering
                  </p>
                </div>
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        {edu.period}
                      </span>
                      <span className="font-medium text-teal-700">{edu.status}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-slate-900">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-slate-700">{edu.institution}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{edu.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-amber-200/70 bg-amber-50/55 px-4 py-3 text-xs leading-relaxed text-slate-700">
              Combining a Telecommunication Technology engineering foundation and final-year BSc in
              CSE with daily enterprise network leadership in Dhaka.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
