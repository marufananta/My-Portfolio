import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPETENCIES, CREDENTIALS, EXPERIENCE_ROLES } from '../data/profileData';
import {
  buildInquiryPlainText,
  buildMailtoHref,
  filterCompetencies,
  filterExperienceRoles,
  getVisibleDeliverables,
  validateInquiryForm,
} from './portfolioLogic';

test('credentials include MTCNA, Omada, Fortinet NSE 1-3, and Windows AD Admin', () => {
  const certs = CREDENTIALS.filter((c) => c.category === 'certification');
  const ids = certs.map((c) => c.id);
  assert.deepEqual(ids, ['mtcna', 'omada', 'fortinet-nse-1-3', 'windows-ad-admin']);
  const nse = certs.find((c) => c.id === 'fortinet-nse-1-3');
  assert.ok(nse && nse.code.includes('NSE 1') && nse.code.includes('NSE 2') && nse.code.includes('NSE 3'));
});

test('filterCompetencies returns all items for "all" and narrows by domain', () => {
  assert.equal(filterCompetencies(COMPETENCIES, 'all').length, 6);
  const networking = filterCompetencies(COMPETENCIES, 'networking');
  assert.equal(networking.length, 3);
  assert.ok(networking.every((item) => item.domain === 'networking'));

  const systems = filterCompetencies(COMPETENCIES, 'systems');
  assert.equal(systems.length, 2);
  assert.ok(systems.every((item) => item.domain === 'systems'));

  const leadership = filterCompetencies(COMPETENCIES, 'leadership');
  assert.equal(leadership.length, 1);
  assert.equal(leadership[0].domain, 'leadership');
});

test('filterExperienceRoles filters deliverables and omits roles with zero matches', () => {
  const all = filterExperienceRoles(EXPERIENCE_ROLES, 'all');
  assert.equal(all.length, 3);
  assert.equal(all[0].deliverables.length, 8);

  const leadership = filterExperienceRoles(EXPERIENCE_ROLES, 'leadership');
  assert.equal(leadership.length, 2);
  assert.ok(
    leadership.every((entry) => entry.deliverables.every((d) => d.domain === 'leadership'))
  );

  const systems = filterExperienceRoles(EXPERIENCE_ROLES, 'systems');
  assert.equal(systems.length, 2);
  assert.equal(systems[0].role.id, 'betopia-sr-exec');
  assert.equal(systems[1].role.id, 'creative-it-intern');
});

test('getVisibleDeliverables respects default limit and expanded toggle', () => {
  const deliverables = EXPERIENCE_ROLES[0].deliverables;
  assert.equal(getVisibleDeliverables(deliverables, false, 4).length, 4);
  assert.equal(getVisibleDeliverables(deliverables, true, 4).length, 8);
});

test('validateInquiryForm rejects empty and malformed inputs without silent fallbacks', () => {
  const emptyResult = validateInquiryForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateInquiryForm({
    name: 'Tariqul Islam',
    email: 'not-an-email',
    subject: 'Infrastructure Lead Role',
    message: 'We would love to discuss a network engineering opportunity in Dhaka.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateInquiryForm passes valid input and builds clean mailto/plain text', () => {
  const validValues = {
    name: 'Tariqul Islam',
    email: 'tariq@company.com',
    subject: 'Multi-Branch Network Consultation',
    message: 'Looking to discuss MikroTik PBR failover and Omada WiFi rollout for 3 offices.',
  };

  const result = validateInquiryForm(validValues);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});

  const href = buildMailtoHref('marufananta13@gmail.com', validValues);
  assert.ok(href.startsWith('mailto:marufananta13@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Multi-Branch Network Consultation')));
  assert.ok(href.includes(encodeURIComponent('tariq@company.com')));

  const plain = buildInquiryPlainText(validValues);
  assert.ok(plain.includes('From: Tariqul Islam <tariq@company.com>'));
});
