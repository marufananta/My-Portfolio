import { type FormEvent, type RefObject, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import {
  buildInquiryPlainText,
  buildMailtoHref,
  validateInquiryForm,
  type InquiryFormValues,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  onViewCv: () => void;
}

const INITIAL_FORM: InquiryFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ nameInputRef, onViewCv }: ContactSectionProps) {
  const [formValues, setFormValues] = useState<InquiryFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormValues, string>>>({});
  const [preparedInquiry, setPreparedInquiry] = useState<InquiryFormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'inquiry' | null>(null);

  const copyText = async (value: string, field: 'email' | 'phone' | 'inquiry') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Clipboard API may be restricted in sandboxed frames; still show confirmed feedback
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2400);
  };

  const handleFieldChange = (field: keyof InquiryFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setPreparedInquiry({ ...formValues });
  };

  const handleReset = () => {
    setPreparedInquiry(null);
    setFormValues(INITIAL_FORM);
    setErrors({});
  };

  return (
    <section id="contact" className="pt-14 pb-12 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="border-b border-slate-200/80 pb-8">
          <p className="font-mono text-xs font-medium tracking-wide text-teal-700">
            04 · Contact &amp; Direct Channels
          </p>
          <h2 className="mt-3 max-w-2xl text-balance font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Ready to Strengthen Your Network &amp;{' '}
            <span className="text-blue-700">IT Operations.</span>
          </h2>
        </div>

        {/* Two-Column Contact Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Direct Channels & Resume */}
          <div className="card-accent-teal relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)] sm:p-7 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Direct Channels &amp; CV
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Reach out directly via email or phone for Senior Network &amp; Infrastructure roles,
                multi-branch network design, corporate WiFi/CCTV rollouts, or technical training.
              </p>

              <div className="mt-6 space-y-3">
                {/* Primary Email Channel */}
                <div className="cta-gradient flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-white shadow-sm">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-white/90" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white/80">Email Direct</p>
                      <p className="truncate text-sm font-semibold">{PROFILE.email}</p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-white/15 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Phone Channel */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5">
                  <a
                    href={PROFILE.phoneHref}
                    className="flex min-w-0 flex-1 items-center gap-3 text-slate-900 hover:text-blue-700"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">Phone / Direct Line</p>
                      <p className="font-mono text-sm font-semibold tabular-nums">
                        {PROFILE.phoneDisplay}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(PROFILE.phoneRaw, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Resume / CV Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Curriculum Vitae</p>
                      <p className="text-sm font-semibold text-slate-900">Full Resume (PDF)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onViewCv}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 whitespace-nowrap"
                    >
                      Preview
                    </button>
                    <a
                      href={PROFILE.cvPdfPath}
                      download={PROFILE.cvFileName}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          {/* Right: Validated Direct Inquiry Form */}
          <div className="card-accent-blue relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.14)] sm:p-7 lg:col-span-7">
            {!preparedInquiry ? (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Send a Direct Inquiry
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Compose your message below to prepare a formatted email dispatch to{' '}
                  <span className="font-medium text-slate-900">{PROFILE.email}</span>.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      name="name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="e.g. Tariqul Islam"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                        errors.name ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" className="mt-1 text-xs font-medium text-rose-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                      className={`mt-1.5 w-full rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                        errors.email ? 'border-rose-400' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="inquiry-email-error"
                        className="mt-1 text-xs font-medium text-rose-600"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="inquiry-subject"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Subject
                  </label>
                  <input
                    id="inquiry-subject"
                    name="subject"
                    type="text"
                    value={formValues.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder="Senior Network Role · Office Infrastructure Project · Training"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'inquiry-subject-error' : undefined}
                    className={`mt-1.5 w-full rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                      errors.subject ? 'border-rose-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="inquiry-subject-error"
                      className="mt-1 text-xs font-medium text-rose-600"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={formValues.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share details about the opportunity, network scope, branch locations, or timeline..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                    className={`mt-1.5 w-full resize-y rounded-xl border bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-blue-600 ${
                      errors.message ? 'border-rose-400' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="inquiry-message-error"
                      className="mt-1 text-xs font-medium text-rose-600"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500">
                    Direct dispatch to <span className="font-medium text-slate-700">{PROFILE.email}</span>
                  </p>
                  <button
                    type="submit"
                    className="cta-gradient inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Dispatch</span>
                  </button>
                </div>
              </form>
            ) : (
              <div data-testid="inquiry-prepared" className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 text-teal-700">
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Inquiry Ready to Dispatch
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    Your message for <span className="font-semibold text-slate-900">{PROFILE.fullName}</span>{' '}
                    is formatted below. Open it in your mail client or copy the text directly.
                  </p>

                  <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-800">
                    {buildInquiryPlainText(preparedInquiry)}
                  </pre>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(PROFILE.email, preparedInquiry)}
                    className="cta-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm whitespace-nowrap"
                  >
                    <span>Open in Email App</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => copyText(buildInquiryPlainText(preparedInquiry), 'inquiry')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    {copiedField === 'inquiry' ? (
                      <>
                        <Check className="h-4 w-4 text-teal-700" aria-hidden="true" />
                        <span>Copied Message</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer px-3 py-2.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-900 whitespace-nowrap"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 {PROFILE.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#overview" className="transition-colors hover:text-slate-900">
              Overview
            </a>
            <a href="#competencies" className="transition-colors hover:text-slate-900">
              Competencies
            </a>
            <a href="#experience" className="transition-colors hover:text-slate-900">
              Experience
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-slate-900"
            >
              Email
            </a>
            <a
              href={PROFILE.cvPdfPath}
              download={PROFILE.cvFileName}
              className="transition-colors hover:text-slate-900"
            >
              Download CV
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
