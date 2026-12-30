import { z } from "zod";
const str = z.string().max(600);
const safeUrl = z.string().max(2048).refine(v => {
  if (v === "") return true;
  try { const u = new URL(v); return u.protocol === "https:" && !u.username && !u.password; } catch { return false; }
}, "Enter a valid HTTPS URL");
const imageUrl = z.string().max(2048).refine(v => {
  if (/^\/brand\/[a-z0-9._-]+$/i.test(v)) return true;
  return safeUrl.safeParse(v).success;
}, "Enter an HTTPS image URL or original brand asset");
const colors = ['primary','accent','hover','dark','panel','body','light','alternate','card','soft','border','accentBorder','highlightStart','highlightEnd','muted','previewSurface'];
const hex = z.string().regex(/^#[0-9a-f]{6}$/i, "Enter a six-digit hex colour, e.g. #A3E635");
const labels = keys => Object.fromEntries(keys.map(k=>[k,str]));
const group = (keys, schema) => z.object(Object.fromEntries(keys.map(k=>[k,schema])));
export const brandSettings = z.object({
  name: str, tagline: str, company: str, whatsapp: str, email: str, phone: str, address: str,
  appUrl: safeUrl.optional(), logo: imageUrl.optional(), logoLight: imageUrl.optional(), icon: imageUrl.optional(),
});
export const themeSettings = z.object({
  ...Object.fromEntries(colors.map(k=>[k,hex])),
  font: z.enum(['Poppins','Outfit','Inter','System']), width: z.enum(['standard','compact','wide']),
});
const heading = z.object({ kicker:str, title:str, sub:str });
export const labelSettings = z.object({
  navigation: group(['overview','features','customers','videos','pricing','feedback','gallery','stack','about','contact'],str),
  headings: group(['overview','features','videos','pricing','feedback','why','gallery','stack','about'],heading),
  ...labels(['headerButton','heroBadge','heroPrimary','heroSecondary','heroRotateLabel','highlightedWords','partnerTitle','partnerPending','journeyTitle','compareTitle','voiceTitle','footerExplore','footerWorkspaces','footerContact']),
  rotatingWords: z.array(z.string().max(45)).max(10), benefits: z.array(z.string().max(100)).max(8),
});
export const contactSettings = z.object({
  ...labels(['kicker','title','intro','nameLabel','companyLabel','phoneLabel','emailLabel','interestLabel','messageLabel','otherOption','whatsappButton','emailButton','prepareButton','successTitle','pending','copyButton','anotherButton']),
  showCompany:z.boolean(), showPhone:z.boolean(), showEmail:z.boolean(), showInterest:z.boolean(),
});
