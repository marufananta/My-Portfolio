import { useState } from 'react';
import { ArrowUpRight, FileText, User } from 'lucide-react';
import { KPI_HIGHLIGHTS, PROFILE } from '../data/profileData';

interface HeroSectionProps {
  onStartConversation: () => void;
  onViewCv: () => void;
}

const ACCENT_CLASS = {
  blue: 'card-accent-blue',
  teal: 'card-accent-teal',
  amber: 'card-accent-amber',
  slate: 'card-accent-slate',
} as const;

const VALUE_COLOR = {
  blue: 'text-blue-700',
  teal: 'text-teal-700',
  amber: 'text-amber-700',
  slate: 'text-slate-900',
} as const;

export function HeroSection({ onStartConversation, onViewCv }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="top" className="pt-8 pb-10 sm:pt-10 lg:pt-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Signature Split Dark-to-Studio Editorial Hero Frame */}
        <div className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#070C14] shadow-[0_24px_60px_-28px_rgba(15,23,42,0.32)]">
          {/* Single continuous seamless dark-to-studio gradient across the entire card (no hard seam) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, #060B13 0%, #070E18 36%, #131E2E 46%, #475569 54%, #CBD5E1 63%, #EEF2F6 74%, #F6F8FB 86%, #E4E9F0 100%)',
            }}
          />
          {/* Subtle atmospheric teal floor tint on left dark side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #0d9488 0%, transparent 70%)' }}
          />

          <div className="relative grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Content Column */}
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 lg:col-span-6 lg:py-16 lg:pr-6 lg:pl-12">
              {/* Quiet unboxed kicker metadata */}
              <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs font-medium tracking-wide">
                <span className="text-amber-300">{PROFILE.heroKicker[0]}</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-teal-300">{PROFILE.heroKicker[1]}</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-slate-300">{PROFILE.heroKicker[2]}</span>
              </div>

              {/* Balanced display headline */}
              <h1 className="max-w-lg text-balance font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                {PROFILE.heroHeadlinePrefix}{' '}
                <span className="hero-headline-accent">{PROFILE.heroHeadlineAccent}</span>
              </h1>

              {/* Precision divider hairline */}
              <div
                aria-hidden="true"
                className="my-6 h-[2px] w-24 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #38bdf8 0%, #2dd4bf 55%, #f59e0b 100%)',
                }}
              />

              {/* Lead prose constrained cleanly within the dark high-contrast region */}
              <p className="max-w-[44ch] text-[15px] leading-relaxed text-slate-200/95 sm:text-[15.5px]">
                {PROFILE.heroSummary}
              </p>

              {/* Primary & Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartConversation}
                  className="cta-gradient inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onViewCv}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-white/40 hover:bg-white/18 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <FileText className="h-4 w-4 text-slate-200" aria-hidden="true" />
                  <span>View Full CV</span>
                </button>
              </div>
            </div>

            {/* Right Portrait Column — seamless integration with no inner seam */}
            <div className="relative flex min-h-[360px] items-end justify-center overflow-hidden bg-gradient-to-b from-[#E7ECF2] via-[#F4F7FA] to-[#E3E8EF] pt-4 lg:col-span-6 lg:min-h-[510px] lg:justify-end lg:bg-none lg:pr-6 lg:pt-4">
              {!portraitFailed ? (
                <img
                  src={PROFILE.portraitPath}
                  alt={`${PROFILE.fullName} — ${PROFILE.roleTitle}`}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="relative z-0 h-[375px] w-auto max-w-none object-contain object-bottom mix-blend-multiply select-none sm:h-[430px] lg:h-[495px]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-slate-500">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 text-slate-600">
                    <User className="h-10 w-10" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">{PROFILE.fullName}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Highlight Strip */}
        <div
          data-testid="kpi-strip"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {KPI_HIGHLIGHTS.map((kpi) => (
            <div
              key={kpi.id}
              className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.14)] ${ACCENT_CLASS[kpi.accent]}`}
            >
              <p className="font-mono text-xs font-medium tracking-wide text-slate-500">
                {kpi.label}
              </p>
              <p
                className={`mt-2 font-display text-[22px] font-bold tracking-tight tabular-nums ${VALUE_COLOR[kpi.accent]}`}
              >
                {kpi.value}
              </p>
              <p className="mt-1.5 text-[13px] leading-snug text-slate-600">{kpi.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
