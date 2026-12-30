// Public-portfolio presentation settings. Defaults preserve the approved layout.
export const THEME = {
  primary: '#A3E635', accent: '#426B22', hover: '#84CC16',
  dark: '#14282B', panel: '#1E3033', body: '#4B605C',
  light: '#F6F8F4', alternate: '#EAF0E8', card: '#FFFFFF',
  soft: '#F1F8E6', border: '#D9E3D7', accentBorder: '#D2E7B8',
  highlightStart: '#94D82D', highlightEnd: '#B5F04C',
  muted: '#D5E2DB', previewSurface: '#F1F5EF',
  font: 'Poppins', width: 'standard',
};
export const THEME_COLORS = [
  ['primary','Primary buttons / bright accent'], ['accent','Deep green accent / text'],
  ['hover','Primary button hover'], ['dark','Hero / footer / headings'],
  ['panel','Dark cards'], ['body','Body text'], ['light','Light background'],
  ['alternate','Alternate section background'], ['card','Card surface'],
  ['soft','Pale accent'], ['border','Card border'], ['accentBorder','Accent border'],
  ['highlightStart','Heading gradient start'], ['highlightEnd','Heading gradient end'],
  ['muted','Muted text on dark'], ['previewSurface','Preview row surface'],
];
export const NAV_IDS = ['overview','features','customers','videos','pricing','feedback','gallery','stack','about','contact'];
export const HEADING_IDS = ['overview','features','videos','pricing','feedback','why','gallery','stack','about'];
export const LABELS = {
  navigation: Object.fromEntries(NAV_IDS.map(k => [k, ''])),
  headings: Object.fromEntries(HEADING_IDS.map(k => [k, { kicker:'', title:'', sub:'' }])),
  headerButton: 'Open BPOH', heroBadge: 'Verified employers only',
  heroPrimary: 'Browse verified jobs', heroSecondary: 'See what it does', heroRotateLabel: 'Built for',
  rotatingWords: ['Remote Jobs','BPO Candidates','Customer Support','Data Entry','Typing Skills','Recruitment'],
  benefits: ['No application fees','Human-reviewed employers','Language, shift and tools match'],
  highlightedWords: 'actually, trust, opportunities',
  partnerTitle: 'Approved partners', partnerPending: 'Partner content pending approval',
  journeyTitle: 'Your BPO journey in 3 steps', compareTitle: 'Compare workspaces',
  voiceTitle: 'In their own voice', footerExplore: 'Explore', footerWorkspaces: 'Workspaces', footerContact: 'Contact',
};
export const CONTACT = {
  kicker:'Contact us', title:'Explore the BPOH platform',
  intro:'Tell us whether you are looking for remote BPO opportunities or hiring talent, and let us know how we can help.',
  nameLabel:'Your name', companyLabel:'Company / Organization (optional)', phoneLabel:'Phone (optional)',
  emailLabel:'Email', interestLabel:'Interested in', messageLabel:'Message',
  showCompany:true, showPhone:true, showEmail:true, showInterest:true,
  otherOption:'Not sure yet', whatsappButton:'📨 Send via WhatsApp', emailButton:'📨 Send via email',
  prepareButton:'📨 Prepare inquiry', successTitle:'Your inquiry is ready', pending:'Details pending',
  copyButton:'Copy inquiry', anotherButton:'Prepare another →',
};
export const BRAND_SLOTS = ['brand-logo-dark','brand-logo-light','brand-favicon'];
const FONT = { Poppins: "'Poppins', system-ui, sans-serif", Outfit: "'Outfit Variable', system-ui, sans-serif", Inter: "'Inter Variable', system-ui, sans-serif", System: 'system-ui, sans-serif' };
const WIDTH = { standard:'80rem', compact:'72rem', wide:'90rem' };
export function mergeSettings(defaults, saved) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return defaults;
  return Object.fromEntries(Object.entries(defaults).map(([k, v]) => [k,
    v && typeof v === 'object' && !Array.isArray(v) ? mergeSettings(v, saved[k]) : saved[k] ?? v]));
}
export function themeStyle(saved) {
  const theme = mergeSettings(THEME, saved);
  const result = { colorScheme:'light', '--site-font':FONT[theme.font] || FONT.Poppins, '--site-width':WIDTH[theme.width] || WIDTH.standard };
  for (const [key] of THEME_COLORS) {
    const color = /^#[0-9a-f]{6}$/i.test(theme[key]) ? theme[key] : THEME[key];
    result['--site-' + key] = [1,3,5].map(i => parseInt(color.slice(i,i+2),16)).join(' ');
  }
  result['--brand-400'] = result['--site-primary'];
  result['--brand-500'] = result['--brand-600'] = result['--site-accent'];
  result['--brand-800'] = result['--site-dark'];
  return result;
}
