// Keep a configured international WhatsApp number separate from display phone text.
export function normalizeWhatsApp(value) {
  const text = String(value ?? '').trim();
  const digits = text.replace(/[+\s()-]/g, '');
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : '';
}
export function whatsappLink(value, message = '') {
  const number = normalizeWhatsApp(value);
  if (!number) return '';
  return `https://wa.me/${number}${message ? '?text=' + encodeURIComponent(message) : ''}`;
}
export function buildInquiry(f, brandName = 'RemoteBPO Hub') {
  return [
    `${brandName} Inquiry`,
    `Name: ${f.name || '-'}`,
    `Company: ${f.shop || '-'}`,
    `Phone: ${f.phone || '-'}`,
    `Email: ${f.email || '-'}`,
    `Interested in: ${f.plan || '-'}`,
    '', String(f.message || ''),
  ].join('\n');
}
