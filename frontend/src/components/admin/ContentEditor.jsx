/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useEffect, useState } from "react";
import { api, errMsg } from "@/lib/client-api";
import { BRAND, COMPARE, HERO, PLANS, RAXWO, ROLES, STACK, STATS, WHY_US } from "@/components/bpoh/portfolioData";
import { THEME, THEME_COLORS, LABELS, CONTACT, NAV_IDS, HEADING_IDS, mergeSettings } from "@/components/bpoh/siteSettings";
import { remapComparison } from "@/components/bpoh/comparison";
import { usePortfolio } from "@/components/bpoh/adminTools";
import { Badge, Card, Icon, Kbd, Spinner } from "./ui";
import { useToast } from "./Toast";

// A tiny schema language: obj / list (of objects) / rows (of [a, b, c] tuples) plus a few leaf types.
const text = (k, label, hint) => ({ t: "text", k, label, hint });
const area = (k, label, hint) => ({ t: "area", k, label, hint });
const lines = (k, label, hint) => ({ t: "lines", k, label, hint });
const color = (k, label) => ({ t: "color", k, label });
const select = (k, label, options) => ({ t: "select", k, label, options });
const num = (k, label, hint) => ({ t: "num", k, label, hint });
const bool = (k, label) => ({ t: "bool", k, label });
const pairs = (k, label, hint) => ({ t: "pairs", k, label, hint });
const obj = (fields) => ({ t: "obj", fields });
const list = (k, label, fields, blank, noun = "item") => ({ t: "list", k, label, fields, blank, noun });
const rows = (k, label, cols, blank, cell, noun = "row") => ({ t: "rows", k, label, cols, blank, cell, noun });

const moduleFields = [
  text("emoji", "Emoji"), text("title", "Title"), text("shot", "Screenshot name", "Used when uploading screenshots for this feature."),
  area("desc", "Description"), lines("subtopics", "Highlights", "One per line."), lines("steps", "How to use", "One step per line."),
];

const headingFields = [text("kicker", "Kicker"), text("title", "Heading"), area("sub", "Description")];
export const SECTIONS = {
  theme: { fallback: THEME, schema: obj([
    ...THEME_COLORS.map(([key,label]) => color(key,label)),
    select("font","Website font",["Poppins","Outfit","Inter","System"].map(x => [x,x])),
    select("width","Content width",[["standard","Original (1280 px)"],["compact","Compact (1152 px)"],["wide","Wide (1440 px)"]]),
  ]) },
  labels: { fallback: LABELS, schema: obj([
    { ...obj(NAV_IDS.map(k => text(k, k, "Blank keeps original label."))), k:"navigation", label:"Navigation" },
    { ...obj(HEADING_IDS.map(k => ({ ...obj(headingFields), k, label:k }))), k:"headings", label:"Section headings (blank keeps original)" },
    text("headerButton","Header button"), text("heroBadge","Hero badge"), text("heroPrimary","Hero primary button"), text("heroSecondary","Hero secondary button"),
    text("heroRotateLabel","Rotating text label"), lines("rotatingWords","Rotating words"), lines("benefits","Hero benefits"),
    text("highlightedWords","Highlighted headline words","Separate words with commas."),
    text("partnerTitle","Partner heading"), text("partnerPending","Pending partner heading"), text("journeyTitle","Journey heading"),
    text("compareTitle","Comparison heading"), text("voiceTitle","Voice video heading"), text("footerExplore","Footer explore heading"),
    text("footerWorkspaces","Footer workspace heading"), text("footerContact","Footer contact heading"),
  ]) },
  contact: { fallback: CONTACT, schema: obj([
    text("kicker","Contact kicker"), text("title","Contact heading"), area("intro","Contact description"),
    text("nameLabel","Name field"), text("companyLabel","Company field"), text("phoneLabel","Phone field"),
    text("emailLabel","Email field"), text("interestLabel","Interest field"), text("messageLabel","Message field"),
    bool("showCompany","Show company field"), bool("showPhone","Show phone field"), bool("showEmail","Show email field"),
    bool("showInterest","Show interest selector"), text("otherOption","Other interest option"),
    text("whatsappButton","WhatsApp button"), text("emailButton","Email button"), text("prepareButton","Prepare inquiry button"),
    text("successTitle","Inquiry confirmation heading"), text("pending","Missing contact details label"),
    text("copyButton","Copy inquiry button"), text("anotherButton","Prepare another button"),
  ]) },
  brand: {
    fallback: BRAND,
    schema: obj([text("name", "Name"), text("tagline", "Tagline"), text("company", "Company"), text("appUrl", "Official application URL"), text("logo", "Logo on dark background", "HTTPS image URL or uploaded logo in Screenshots → brand-logo-dark (PC)."), text("logoLight", "Logo on light background", "HTTPS image URL or Screenshots → brand-logo-light (PC)."), text("icon", "Favicon", "HTTPS image URL or Screenshots → brand-favicon (PC)."), text("whatsapp", "WhatsApp number", "International country code and number. Leave blank until approved. Example: 94771234567"), text("phone", "Phone (shown on the page)"), text("email", "Email"), text("address", "Location")]),
  },
  hero: { fallback: HERO, schema: obj([area("headline", "Headline"), area("sub", "Intro text")]) },
  stats: { fallback: STATS, schema: rows(null, "Numbers", ["Emoji", "Value", "Label"], ["", "", ""], false, "number") },
  plans: {
    fallback: PLANS,
    schema: list(null, "Plans", [text("id", "Id", "Letters only, no spaces."), text("emoji", "Emoji"), text("name", "Name"), text("for", "Who it is for"), num("lkr", "Monthly price (LKR)", "Leave blank until confirmed."), num("usd", "Monthly price (USDT)", "Leave blank until confirmed."), lines("features", "Features", "One per line."), bool("popular", "Highlight this workspace")],
      { id: "new", emoji: "", name: "New plan", lkr: null, usd: null, for: "", features: [], popular: false }, "plan"),
  },
  compare: {
    fallback: COMPARE,
    schema: rows(null, "Rows", ["Feature", ...PLANS.map((p) => p.name)], ["", ...PLANS.map(() => "no")], true, "row"),
  },
  why: { fallback: WHY_US, schema: rows(null, "Reasons", ["Emoji", "Title", "Text"], ["", "", ""], false, "reason") },
  stack: {
    fallback: STACK,
    schema: list(null, "Groups", [text("group", "Group name"), pairs("items", "Items", "One per line, written as: emoji | name")], { group: "New group", items: [] }, "group"),
  },
  about: {
    fallback: RAXWO,
    schema: obj([area("about", "About text"), rows("values", "Mission, vision and promise", ["Emoji", "Title", "Text"], ["", "", ""], false, "value"), list("websites", "Websites", [text("name", "Name"), text("url", "Website link")], { name: "", url: "" }, "website")]),
  },
  roles: {
    fallback: ROLES,
    schema: list(null, "User roles", [text("id", "Id", "Letters only, no spaces."), text("emoji", "Emoji"), text("name", "Name"), area("intro", "Intro"), list("modules", "Features", moduleFields, { emoji: "", title: "New feature", shot: "new-feature", desc: "", subtopics: [], steps: [] }, "feature")],
      { id: "new-role", emoji: "", name: "New role", intro: "", modules: [] }, "role"),
  },
};

const clone = (v) => JSON.parse(JSON.stringify(v));
const cellText = (v) => (v === true ? "yes" : v === false ? "no" : String(v ?? ""));
const cellValue = (v) => (v.trim().toLowerCase() === "yes" ? true : v.trim().toLowerCase() === "no" ? false : v);

function Labeled({ label, hint, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-copy-body">{label}</span>
      {children}
      {hint && <span className="text-xs text-copy-secondary">{hint}</span>}
    </label>
  );
}

function Leaf({ node, value, onChange }) {
  if (node.t === "color") return <Labeled label={node.label}><div className="flex items-center gap-3"><input type="color" aria-label={node.label} value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"} onChange={e=>onChange(e.target.value)} className="h-10 w-14 rounded border border-slate-200 bg-white" /><input aria-label={node.label + " hex"} className="field flex-1" value={value ?? ""} onChange={e=>onChange(e.target.value)} /></div></Labeled>;
  if (node.t === "select") return <Labeled label={node.label}><select className="field" value={value} onChange={e=>onChange(e.target.value)}>{node.options.map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></Labeled>;
  if (node.t === "bool")
    return (
      <label className="flex items-center gap-2.5 text-sm font-medium text-copy-body">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-copy-accent focus:ring-brand-600" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        {node.label}
      </label>
    );
  if (node.t === "num")
    return (
      <Labeled label={node.label} hint={node.hint}>
        <input type="number" min="0" className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} />
      </Labeled>
    );
  if (node.t === "area")
    return <Labeled label={node.label} hint={node.hint}><textarea rows={3} className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value)} /></Labeled>;
  if (node.t === "lines")
    return <Labeled label={node.label} hint={node.hint}><textarea rows={4} className="field" value={(value ?? []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} /></Labeled>;
  if (node.t === "pairs")
    return (
      <Labeled label={node.label} hint={node.hint}>
        <textarea rows={4} className="field" value={(value ?? []).map(([a, b]) => `${a} | ${b}`).join("\n")}
          onChange={(e) => onChange(e.target.value.split("\n").map((l) => { const [a, ...b] = l.split("|"); return [a.trim(), b.join("|").trim()]; }))} />
      </Labeled>
    );
  return <Labeled label={node.label} hint={node.hint}><input className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value)} /></Labeled>;
}

function Node({ node, value, onChange }) {
  if (node.t === "obj")
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {node.label && <h3 className="sm:col-span-2 font-semibold text-copy-heading capitalize">{node.label}</h3>}
        {node.fields.map((f) => (
          <div key={f.k} className={f.t === "area" || f.t === "lines" || f.t === "pairs" || f.t === "list" || f.t === "rows" || f.t === "obj" ? "sm:col-span-2" : ""}>
            <Node node={f} value={value?.[f.k]} onChange={(v) => onChange({ ...value, [f.k]: v })} />
          </div>
        ))}
      </div>
    );
  if (node.t === "list" || node.t === "rows") return <Rows node={node} value={value ?? []} onChange={onChange} />;
  return <Leaf node={node} value={value} onChange={onChange} />;
}

const mini = "rounded-md px-2 py-1 text-xs font-medium text-copy-secondary transition hover:bg-slate-200/70 hover:text-slate-800 disabled:opacity-30";

function Rows({ node, value, onChange }) {
  const set = (i, v) => onChange(value.map((x, j) => (j === i ? v : x)));
  const move = (i, d) => {
    const to = i + d;
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    [next[i], next[to]] = [next[to], next[i]];
    onChange(next);
  };
  return (
    <div className="grid gap-3">
      {node.label && <p className="text-sm font-semibold text-copy-heading">{node.label} <span className="font-normal text-slate-400">({value.length})</span></p>}
      {value.map((item, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{node.noun} {i + 1}</span>
            <span className="flex gap-1">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className={mini}>Up</button>
              <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} className={mini}>Down</button>
              <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className={`${mini} !text-red-500 hover:!bg-red-50 hover:!text-red-600`}>Remove</button>
            </span>
          </div>
          {node.t === "rows" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {node.cols.map((c, ci) => (
                <Labeled key={c} label={c}>
                  <input className="field" value={node.cell && ci > 0 ? cellText(item[ci]) : (item[ci] ?? "")}
                    onChange={(e) => set(i, node.cols.map((_, k) => (k === ci ? (node.cell && ci > 0 ? cellValue(e.target.value) : e.target.value) : (item[k] ?? ""))))} />
                </Labeled>
              ))}
            </div>
          ) : (
            <Node node={{ t: "obj", fields: node.fields }} value={item} onChange={(v) => set(i, v)} />
          )}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, clone(node.blank)])}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-sm font-semibold text-copy-body transition hover:border-brand-400 hover:bg-brand-50/50 hover:text-copy-accent">
        <Icon name="plus" size={16} /> Add {node.noun}
      </button>
    </div>
  );
}

/** Drops blank lines and blank pairs before saving. */
function strip(node, v) {
  if (node.t === "lines") return (v ?? []).map((x) => x.trim()).filter(Boolean);
  if (node.t === "pairs") return (v ?? []).filter(([a, b]) => a || b);
  if (node.t === "obj") return Object.fromEntries(node.fields.map((f) => [f.k, strip(f, v?.[f.k])]));
  if (node.t === "list") return (v ?? []).map((item) => strip({ t: "obj", fields: node.fields }, item));
  return v;
}

export function ContentEditor({ section, onDirty }) {
  const { content, reload } = usePortfolio();
  const toast = useToast();
  const plans = content.plans ?? PLANS;
  const cfg = section === "compare"
    ? { fallback: remapComparison(COMPARE, PLANS, plans),
        schema: rows(null, "Rows", ["Feature", ...plans.map(p => p.name)], ["", ...plans.map(() => "no")], true, "row") }
    : SECTIONS[section];
  const saved = content[section];
  const initial = () => clone(section === "compare" ? remapComparison(saved ?? cfg.fallback, plans, plans) : ["brand","theme","labels","contact"].includes(section) ? mergeSettings(cfg.fallback, saved) : saved ?? cfg.fallback);
  const [draft, setDraft] = useState(initial);
  const [base, setBase] = useState(() => JSON.stringify(strip(cfg.schema, initial())));
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(strip(cfg.schema, draft)) !== base;

  async function save() {
    setBusy(true);
    try {
      const data = strip(cfg.schema, draft);
      await api(`/api/admin/portfolio/content/${section}`, { method: "PUT", body: { data } });
      setBase(JSON.stringify(data));
      await reload();
      toast("success", "Saved. The website now shows this.");
    } catch (e) {
      toast("error", errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    onDirty?.(dirty);
    return () => onDirty?.(false);
  }, [dirty]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !busy) save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }); // runs every render so it always saves the latest draft

  async function reset() {
    if (!window.confirm("Go back to the original text for this section?")) return;
    setBusy(true);
    try {
      await api(`/api/admin/portfolio/content/${section}`, { method: "DELETE" });
      const fresh = clone(cfg.fallback);
      setDraft(fresh);
      setBase(JSON.stringify(strip(cfg.schema, fresh)));
      await reload();
      toast("success", "Restored the original.");
    } catch (e) {
      toast("error", errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4 pb-24">
      <Card>
        <Node node={cfg.schema} value={draft} onChange={setDraft} />
      </Card>
      <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-lg shadow-slate-900/10 backdrop-blur">
        <div className="flex items-center gap-2 text-sm">
          {dirty ? <Badge tone="amber">Unsaved changes</Badge> : <Badge tone="green">All changes saved</Badge>}
          {saved ? <span className="hidden text-slate-400 sm:inline">Edited</span> : <span className="hidden text-slate-400 sm:inline">Using the original text</span>}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" disabled={busy || !saved} onClick={reset} className="btn-admin-ghost">Restore original</button>
          <button type="button" disabled={busy || !dirty} onClick={save} className="btn-admin">
            {busy ? (<><Spinner /> Saving…</>) : (<>Save changes <Kbd>Ctrl S</Kbd></>)}
          </button>
        </div>
      </div>
    </div>
  );
}
