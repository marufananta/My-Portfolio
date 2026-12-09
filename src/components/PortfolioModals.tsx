import { useEffect } from 'react';
import { CheckCircle2, Download, Mail, MapPin, Phone, X } from 'lucide-react';
import {
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE_ROLES,
  PROFILE,
  type CredentialItem,
  type OperationalPillar,
} from '../data/profileData';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-2xl',
}: ModalShellProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`relative flex max-h-[88vh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl ${maxWidthClass}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div>
            {subtitle && (
              <p className="font-mono text-xs font-semibold text-teal-700">
                {subtitle}
              </p>
            )}
            <h2 id="modal-title" className="mt-1 font-display text-xl font-bold text-slate-900">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6">{children}</div>
      </div>
    </div>
  );
}

export function PillarDetailModal({
  pillar,
  onClose,
}: {
  pillar: OperationalPillar;
  onClose: () => void;
}) {
  return (
    <ModalShell
      title={pillar.title}
      subtitle={`${pillar.index} · ${pillar.category}`}
      onClose={onClose}
    >
      <p className="text-sm leading-relaxed text-slate-600">{pillar.summary}</p>

      <div className="mt-6">
        <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
          Core Technologies &amp; Scope
        </h3>
        <p className="mt-2 text-sm font-medium text-slate-800">
          {pillar.technologies.join(' · ')}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
          Operational Deliverables
        </h3>
        <ul className="mt-3 space-y-3">
          {pillar.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/55 px-4 py-3.5 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Operational Impact: </span>
        {pillar.impactNote}
      </div>
    </ModalShell>
  );
}

export function CredentialDetailModal({
  credential,
  onClose,
}: {
  credential: CredentialItem;
  onClose: () => void;
}) {
  return (
    <ModalShell
      title={credential.title}
      subtitle={`${credential.code} · ${credential.issuer}`}
      onClose={onClose}
    >
      <p className="text-sm leading-relaxed text-slate-600">{credential.shortSummary}</p>

      <div className="mt-6">
        <h3 className="font-mono text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
          Covered Technical Scope
        </h3>
        <ul className="mt-3 space-y-3">
          {credential.coveredScope.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">Applied Practice: </span>
        {credential.practicalApplication}
      </div>
    </ModalShell>
  );
}

export function FullCvModal({ onClose }: { onClose: () => void }) {
  const certs = CREDENTIALS.filter((c) => c.category === 'certification');

  return (
    <ModalShell
      title={PROFILE.fullName}
      subtitle={PROFILE.roleTitle}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
    >
      {/* Contact Header & PDF Download Action */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {PROFILE.location}
          </span>
          <a
            href={PROFILE.phoneHref}
            className="inline-flex items-center gap-1.5 font-mono hover:text-blue-700"
          >
            <Phone className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {PROFILE.phoneRaw}
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-blue-700"
          >
            <Mail className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            {PROFILE.email}
          </a>
        </div>

        <a
          href={PROFILE.cvPdfPath}
          download={PROFILE.cvFileName}
          className="cta-gradient inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white shadow-sm whitespace-nowrap shrink-0"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download Original PDF</span>
        </a>
      </div>

      {/* Professional Summary */}
      <div className="mt-6">
        <h3 className="font-mono text-xs font-semibold text-blue-700">
          Professional Summary
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{PROFILE.fullSummary}</p>
      </div>

      {/* Core Skills */}
      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="font-mono text-xs font-semibold text-blue-700">
          Core Skills
        </h3>
        <div className="mt-3 space-y-2 text-sm text-slate-700">
          <p>
            <span className="font-semibold text-slate-900">Networking: </span>
            MikroTik, Cisco, Omada, CCTV Systems, Routing &amp; Switching, Failover Configuration,
            Policy-Based Routing (PBR), NAT, Network Design &amp; Implementation
          </p>
          <p>
            <span className="font-semibold text-slate-900">Systems &amp; Infrastructure: </span>
            Windows Active Directory (AD), WHM, Proxmox, VMware, RAID, VMS
          </p>
          <p>
            <span className="font-semibold text-slate-900">Management: </span>
            Team Management, IT Inventory Management, Project Leadership, Decision-Making Under
            Pressure
          </p>
        </div>
      </div>

      {/* Professional Experience */}
      <div className="mt-6 border-t border-slate-100 pt-5">
        <h3 className="font-mono text-xs font-semibold text-blue-700">
          Professional Experience
        </h3>
        <div className="mt-4 space-y-5">
          {EXPERIENCE_ROLES.map((role) => (
            <div key={role.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-sm font-bold text-slate-900">
                  {role.roleTitle} — {role.organization}
                </h4>
                <span className="font-mono text-xs text-slate-500 tabular-nums">{role.period}</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {role.deliverables.map((d) => (
                  <li key={d.id}>{d.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certifications */}
      <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2">
        <div>
          <h3 className="font-mono text-xs font-semibold text-blue-700">
            Education
          </h3>
          <div className="mt-3 space-y-3">
            {EDUCATION.map((edu) => (
              <div key={edu.id}>
                <p className="text-sm font-semibold text-slate-900">{edu.degree}</p>
                <p className="text-xs text-slate-600">
                  {edu.institution} · {edu.period}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs font-semibold text-blue-700">
            Certifications
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {certs.map((cert) => (
              <li key={cert.id}>
                <span className="font-semibold text-slate-900">{cert.code}</span> — {cert.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  );
}
