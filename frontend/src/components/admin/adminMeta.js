/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Names, help text and icons for everything an admin can edit, shared by the dashboard and the content screen.
export const META = {
  theme: ["Website appearance", "Change public colours, font and content width. Reset restores the approved BPOH theme.", "grid"],
  labels: ["Navigation & headings", "Manage navigation labels, section headings and buttons. Blank heading overrides keep the original text.", "text"],
  contact: ["Contact form", "Edit form content and toggle optional fields.", "content"],
  brand: ["Brand & contact", "Name, logo image links, application URL, tagline, phone, WhatsApp and email shown across the site. Upload logos and favicon using the reserved PC slots under Screenshots. Configure an approved WhatsApp number to activate the floating WhatsApp button and inquiry form.", "info"],
  hero: ["Home headline", "The big headline and the intro text at the very top of the home page.", "text"],
  stats: ["Product highlights", "The four factual highlights under the product overview.", "chart"],
  plans: ["Workspaces", "Role names, descriptions and included features.", "tag"],
  compare: ["Compare table", "The feature-by-feature comparison table under the workspace cards. Type yes, no or any text.", "grid"],
  why: ["Why choose us", "The reasons shown as cards in the Why choose us section.", "check"],
  stack: ["Tech stack", "Technologies and hosting providers, grouped by type.", "grid"],
  about: ["About Raxwo", "Company description, mission, vision, website links and editable website covers.", "users"],
  roles: ["Features by role", "Each user role, its features, highlights and the steps to use them.", "content"],
  client: ["Verified clients", "Approved client logos. Until added, the site shows an approval notice.", "users"],
  gallery: ["Gallery media", "BPOH screenshots grouped by candidate and recruitment workspaces.", "image"],
  screen: ["Screenshots", "Upload a PC, tablet and mobile screenshot for each feature so the device mockups show real screens.", "image"],
  testimonial: ["Testimonials", "Written customer feedback in the Client feedback section.", "quote"],
  video: ["Feature videos", "YouTube videos with short how-to steps beside them.", "video"],
  voice: ["Customer voice videos", "Approved YouTube clips of customers speaking about BPOH.", "video"],
};

export const GROUPS = [
  ["Text & workspaces", ["brand", "theme", "labels", "contact", "hero", "stats", "plans", "compare", "why", "stack", "about", "roles"]],
  ["Photos & videos", ["client", "gallery", "screen", "testimonial", "video", "voice"]],
];

/** Colour for an activity-log action: created, removed, signed in/out, or edited. */
export const actionTone = (action = "") =>
  /delet|remov/.test(action) ? "red" : /creat|add/.test(action) ? "green" : /login|logout/.test(action) ? "slate" : "blue";
