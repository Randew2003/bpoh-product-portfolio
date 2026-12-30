import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeWhatsApp, whatsappLink, buildInquiry} from './contactLinks.js';
test('accepts formatted international numbers but not local or invalid numbers', () => {
  assert.equal(normalizeWhatsApp('+94 77 123 4567'), '94771234567');
  assert.equal(normalizeWhatsApp('0771234567'), '');
  assert.equal(normalizeWhatsApp(''), '');
  assert.equal(normalizeWhatsApp('https://wa.me/94771234567'), '');
});
test('configured WhatsApp links include encoded inquiry', () => {
  const msg = buildInquiry({name:'Demo',plan:'Candidate',message:'Can I apply? & how'});
  const url = new URL(whatsappLink('94771234567', msg));
  assert.equal(url.pathname, '/94771234567');
  assert.equal(url.searchParams.get('text'), msg);
  assert.equal(whatsappLink(''), '');
});
