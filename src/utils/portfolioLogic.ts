import type {
  CompetencyCardItem,
  CompetencyDomain,
  ExperienceDomain,
  ExperienceRole,
} from '../data/profileData';

export type CompetencyFilter = 'all' | CompetencyDomain;
export type ExperienceFilter = 'all' | ExperienceDomain;

export interface InquiryFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormValues, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterCompetencies(
  items: readonly CompetencyCardItem[],
  filter: CompetencyFilter
): CompetencyCardItem[] {
  if (filter === 'all') {
    return [...items];
  }
  return items.filter((item) => item.domain === filter);
}

export interface FilteredExperienceRole {
  role: ExperienceRole;
  deliverables: ExperienceRole['deliverables'];
}

export function filterExperienceRoles(
  roles: readonly ExperienceRole[],
  filter: ExperienceFilter
): FilteredExperienceRole[] {
  return roles
    .map((role) => ({
      role,
      deliverables:
        filter === 'all'
          ? [...role.deliverables]
          : role.deliverables.filter((item) => item.domain === filter),
    }))
    .filter((entry) => entry.deliverables.length > 0);
}

export function getVisibleDeliverables<T>(
  items: readonly T[],
  expanded: boolean,
  defaultLimit = 4
): T[] {
  if (expanded || items.length <= defaultLimit) {
    return [...items];
  }
  return items.slice(0, defaultLimit);
}

export function validateInquiryForm(values: InquiryFormValues): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormValues, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please add a short subject line.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a few details about the role or project (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildInquiryPlainText(values: InquiryFormValues): string {
  return [
    `Subject: ${values.subject.trim()}`,
    `From: ${values.name.trim()} <${values.email.trim()}>`,
    '',
    values.message.trim(),
  ].join('\n');
}

export function buildMailtoHref(recipientEmail: string, values: InquiryFormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const bodyText = [
    `Hello Maruf,`,
    '',
    values.message.trim(),
    '',
    '—',
    `Sent by: ${values.name.trim()}`,
    `Reply-to: ${values.email.trim()}`,
  ].join('\n');
  const body = encodeURIComponent(bodyText);
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
