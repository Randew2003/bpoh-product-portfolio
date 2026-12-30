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
The BPOH logo is a provisional portfolio wordmark. Replace with approved brand assets.
Admin: manage hero, highlights, role features, workspaces, comparison, technology, about, approved logos, screenshots, videos and feedback. Contact links are hidden until a phone or email is configured.
The original public portfolio design is light-only with dark sections; the admin remains light.
See MEDIA_PENDING.md for remaining media.
