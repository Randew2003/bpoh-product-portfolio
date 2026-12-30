# BPOH Product Portfolio
A standalone animated portfolio and admin CMS for RemoteBPO Hub, adapted from the authorized Fintarg portfolio base. The existing BPOH application is not modified.
Original proprietary license, notices and attribution are retained; this adaptation does not grant additional rights.

## Stack
React / Vite / Tailwind / Framer Motion · Express · MongoDB Atlas · Cloudinary.
The product's documented stack (Next.js, PostgreSQL, etc.) is separate from this portfolio's stack.

## Local development (Node 22 LTS recommended)
```powershell
npm ci
npm --prefix frontend ci
npm run dev
```
In a second terminal:
```powershell
npm run dev:frontend
```
Public portfolio: http://localhost:5173
Admin: http://localhost:5173/admin
Public fallback works without a database. For admin authentication and CMS persistence:
```powershell
Copy-Item backend/.env.example backend/.env
```
Fill in the MongoDB Atlas connection string, unique AUTH_SECRET (at least 32 characters), admin email and password (at least 12 characters), and optional Cloudinary credentials. The backend explicitly uses the **bpoh_portfolio** database; create a dedicated MongoDB user restricted to that database. Never reuse production application credentials.
```powershell
npm run seed
```
Remove the initial ADMIN_PASSWORD from the env after seeding. Never commit .env.
Cloudinary credentials are needed for image uploads. The BPOH cloud media prefix and session cookie are distinct from the base portfolio.

## Production
```powershell
npm run build
npm start
```
Open http://localhost:5000. A Vercel configuration is included for deployment to a new project.
Set the same environment variables in Vercel, with SITE_URL set to the new portfolio origin. Use separate credentials.
No repository, database, or deployment is created automatically.

## Content
The candidate UI is based on the supplied Project-BPO source. Employer and platform-admin workflow descriptions are marked documented MVP scope rather than verified live features.
The portfolio wordmark follows the original RemoteBPO Hub screenshot (dark R mark and lime accent). Replace with official source artwork if supplied.
Admin: manage hero, highlights, role features, workspaces, comparison, technology, about, approved logos, screenshots, videos and feedback. Configure Website content → Brand & contact with an approved international WhatsApp number. Until configured, the floating contact action leads to the inquiry form, which prepares a copyable message without sending it. Once configured, WhatsApp opens with the message ready for user review.
The Fintarg public portfolio layout, fonts, colors, section order, motion and contact layout are retained. BPOH-specific content and branding are used instead of Fintarg content. Unavailable logos, videos, screenshots and feedback remain clearly marked placeholders. No existing CMS entries are overwritten. The admin remains light.
See MEDIA_PENDING.md for remaining media.

### Public portfolio customization
In **Admin → Website content**:
- **Brand & contact:** save the official HTTPS application URL, name, contact details and optional HTTPS logo/favicon URLs. To upload brand images directly, open **Screenshots**, select `brand-logo-dark` (header/footer on dark), `brand-logo-light` (scrolled header), or `brand-favicon`, choose **PC**, and upload JPG/PNG/WebP. The uploaded slot takes priority over the URL; remove the slot to restore the URL/default.
- **Website appearance:** change public palette colours (hex), font and content width. Default settings reproduce the approved green BPOH theme; "Restore original" resets that section without deleting media or other settings. Choose accessible contrasting colours.
- **Navigation & headings:** change menu labels, section headings, hero labels and benefits, and footer headings. Blank heading/menu overrides retain the original; section IDs and routes remain stable.
- **Contact form:** edit the labels, introduction, buttons, and the presence of optional company, phone, email and interest fields. Name and message remain required. Delivery continues through configured WhatsApp/email, or a copyable draft when no channel is configured.

Existing records work without migration. The CMS supports these controlled settings; it is not a free-form page builder, and the underlying section order, form routing, device frames, animation definitions, vendor icons and admin UI remain code-controlled.

### Admin reliability and media editing
- Admin login/dashboard now show API errors instead of a permanent loading indicator; Website content uses an authenticated API that fails visibly instead of silently editing defaults after a database error.
- Comparison columns follow the current saved workspace IDs. Renaming/reordering a workspace retains its associated cells; a newly added workspace starts with no feature flags. Removing a workspace removes that column. Existing comparison rows saved by older versions remain positional until the next workspace save.
- Settings → contact email (fallback when Brand & Contact email is empty), owner name, and social links appear on the public site. Page title, description and Open Graph tags update in the browser. Server-rendered social crawler previews still use static HTML metadata.
- Each media card has Edit and Up/Down. Edit text/YouTube URLs or optionally replace the image; reorder items within the same media type. Screenshots and logo covers still render at their named device/brand slots, regardless of list order. Public content is changed only after a successful save.
- Run `npm test` for isolated API and unit tests. The API test mocks MongoDB and Cloudinary and never contacts real services. Verify real uploads and visual changes in your local admin before deploying.
