import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/profileData';
import {
  filterExperienceRoles,
  getVisibleDeliverables,
  type ExperienceFilter,
} from '../utils/portfolioLogic';

const EXPERIENCE_TABS: { id: ExperienceFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'networking', label: 'Networking' },
  { id: 'systems', label: 'Systems' },
  { id: 'leadership', label: 'Leadership & Teaching' },
];

const ACCENT_CLASS = {
  blue: 'card-accent-blue',
  teal: 'card-accent-teal',
  amber: 'card-accent-amber',
  slate: 'card-accent-slate',
} as const;

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('all');
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({});

  const filteredRoles = filterExperienceRoles(EXPERIENCE_ROLES, activeFilter);

  const toggleExpanded = (roleId: string) => {
    setExpandedRoles((prev) => ({
      ...prev,
      [roleId]: !prev[roleId],
    }));
  };

  return (
    <section id="experience" className="py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wide text-teal-700">
              03 · Experience Timeline
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Proven Execution in Enterprise Operations &amp;{' '}
              <span className="text-blue-700">Technical Mentorship.</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience deliverables"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white p-1 shadow-xs"
          >
            {EXPERIENCE_TABS.map((tab) => {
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

        {/* Experience Cards */}
        <div data-testid="experience-list" className="mt-8 space-y-6">
          {filteredRoles.map(({ role, deliverables }) => {
            const isExpanded = Boolean(expandedRoles[role.id]);
            const canExpand = deliverables.length > 4;
            const visibleDeliverables = getVisibleDeliverables(deliverables, isExpanded, 4);

            return (
              <article
                key={role.id}
                data-testid={`experience-card-${role.id}`}
                className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)] sm:p-7 ${ACCENT_CLASS[role.accent]}`}
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-start">
                  <div className="max-w-3xl">
                    {/* Clean unboxed metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        {role.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700">{role.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                      {role.roleTitle}{' '}
                      <span className="font-semibold text-slate-500">at {role.organization}</span>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{role.summary}</p>
                  </div>

                  {canExpand && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(role.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span>{isExpanded ? 'Show Less' : `Show All (${deliverables.length})`}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>

                {/* Numbered Deliverables Grid */}
                <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {visibleDeliverables.map((item, idx) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/65 px-4 py-3.5"
                    >
                      <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm leading-relaxed text-slate-700">{item.text}</span>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
