import { test } from 'node:test';
import assert from 'node:assert/strict';
import { THEME, LABELS, CONTACT, mergeSettings, themeStyle } from './siteSettings.js';
import { brandSettings, themeSettings, labelSettings, contactSettings } from '../../../../backend/lib/portfolio-settings.js';
import { BRAND } from './portfolioData.js';

test('approved theme and editable settings pass the API schema', () => {
  assert.deepEqual(themeSettings.parse(THEME), THEME);
  assert.deepEqual(labelSettings.parse(LABELS), LABELS);
  assert.deepEqual(contactSettings.parse(CONTACT), CONTACT);
});
test('partial CMS data keeps defaults including nested heading fields', () => {
  const next = mergeSettings(LABELS, { headings: { overview: { title: 'Custom overview' } } });
  assert.equal(next.headings.overview.title, 'Custom overview');
  assert.equal(next.headings.overview.kicker, '');
  assert.equal(next.headerButton, LABELS.headerButton);
  assert.equal(next.navigation.contact, '');
});
test('theme variables reproduce approved palette and layout, with bounded choices', () => {
  const initial = themeStyle({});
  assert.equal(initial['--site-primary'], '163 230 53');
  assert.equal(initial['--site-dark'], '20 40 43');
  assert.equal(initial['--site-width'], '80rem');
  const edited = themeStyle({ primary:'#123456', width:'wide', font:'Inter', dark:'invalid' });
  assert.equal(edited['--site-primary'], '18 52 86');
  assert.equal(edited['--brand-400'], '18 52 86');
  assert.equal(edited['--site-width'], '90rem');
  assert.equal(edited['--site-dark'], initial['--site-dark']);
  assert.equal(themeSettings.safeParse({ ...THEME, primary:'bad' }).success, false);
});
test('brand URLs persist and legacy records without URLs remain valid', () => {
  const legacy = { name:BRAND.name, tagline:BRAND.tagline, company:BRAND.company, whatsapp:'', email:'', phone:'', address:'Sri Lanka' };
  assert.equal(brandSettings.safeParse(legacy).success, true);
  const data = brandSettings.parse({...legacy, appUrl:'https://example.org/jobs', logo:BRAND.logo, logoLight:BRAND.logoLight, icon:BRAND.icon});
  assert.equal(data.appUrl, 'https://example.org/jobs');
  assert.equal(data.logo, BRAND.logo);
  assert.equal(brandSettings.safeParse({...legacy, appUrl:'javascript:alert(1)'}).success, false);
  assert.equal(brandSettings.safeParse({...legacy, logo:'data:text/html,x'}).success, false);
});
