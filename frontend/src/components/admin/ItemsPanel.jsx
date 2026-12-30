/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { api, errMsg } from "@/lib/client-api";
import { BRAND_SLOTS } from "@/components/bpoh/siteSettings";
import { APP_SCREEN_SLOTS, ROLES } from "@/components/bpoh/portfolioData";
import { usePortfolio } from "@/components/bpoh/adminTools";
import { Badge, Card, EmptyState, Field, Icon, Spinner } from "./ui";
import { useToast } from "./Toast";

const IMAGE = ["file", "Image", "file"];
const KINDS = {
  client: { noun: "logo", image: true, contain: true, fields: [["name", "Verified client name", "text", "Approved client name"], IMAGE] },
  gallery: {
    noun: "photo",
    image: true,
    fields: [["title", "Caption", "text", "e.g. Job discovery"], ["galleryType", "Type", "select", [["system", "Product screenshot"], ["shop", "Workspace image"]]], IMAGE],
  },
  screen: { noun: "screenshot", image: true, fields: [["title", "Feature", "select", []], ["device", "Device", "select", [["pc", "PC"], ["tab", "Tablet"], ["mobile", "Mobile"]]], IMAGE] },
  testimonial: {
    noun: "testimonial",
    fields: [["name", "Customer name", "text", "Approved customer name"], ["shop", "Organization", "text", "Approved organization"], ["rating", "Rating", "select", [5, 4, 3, 2, 1].map((n) => [n, `${"★".repeat(n)}  ${n} out of 5`])], ["text", "What they said", "textarea", "Verified feedback in their own words"]],
  },
  video: { noun: "video", fields: [["title", "Video title", "text", "e.g. Make a sale in 3 steps"], ["youtube", "YouTube link", "text", "https://www.youtube.com/watch?v=…"], ["steps", "Steps beside the video (optional)", "textarea", "One step per line"]] },
  voice: { noun: "video", fields: [["name", "Customer name", "text", "Approved customer name"], ["shop", "Organization", "text", "Approved organization"], ["youtube", "YouTube link", "text", "https://www.youtube.com/watch?v=…"]] },
};

function ImageDrop({ name, existing }) {
  const [preview, setPreview] = useState("");
  const [over, setOver] = useState(false);
  const ref = useRef(null);
  const pick = (file) => setPreview(file ? URL.createObjectURL(file) : "");
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  return (
    <label
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (e.dataTransfer.files[0]) {
          ref.current.files = e.dataTransfer.files;
          pick(e.dataTransfer.files[0]);
        }
      }}
      className={`flex min-h-[132px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed p-4 text-center transition focus-within:ring-4 focus-within:ring-brand-600/15 ${over ? "border-brand-500 bg-brand-50" : "border-slate-300 hover:border-brand-400 hover:bg-slate-50"}`}
    >
      {preview || existing ? (
        <img src={preview || existing} alt="Selected file preview" className="max-h-32 rounded-lg object-contain" />
      ) : (
        <>
          <Icon name="upload" size={22} className="text-slate-400" />
          <span className="text-sm font-medium text-copy-body">Drop an image here, or click to browse</span>
          <span className="text-xs text-slate-400">JPG, PNG or WebP, up to 2 MB</span>
        </>
      )}
      <input ref={ref} name={name} type="file" accept="image/jpeg,image/png,image/webp" required={!existing} className="sr-only" onChange={(e) => pick(e.target.files[0])} />
    </label>
  );
}

function Thumb({ item, cfg, onDelete, confirming, setConfirming, onEdit, onMove, index, total, busy }) {
  const ytThumb = item.youtube ? `https://img.youtube.com/vi/${item.youtube}/mqdefault.jpg` : "";
  return (
    <motion.li layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {(cfg.image || ytThumb) && (
        <div className={`aspect-[4/3] ${cfg.contain ? "bg-slate-50 p-4" : "bg-slate-100"}`}>
          <img src={cfg.image ? item.imageUrl : ytThumb} alt="" loading="lazy" className={`h-full w-full ${cfg.contain ? "object-contain" : "object-cover"}`} />
        </div>
      )}
      <div className="p-3.5">
        {item.kind === "testimonial" && <p className="mb-1 text-amber-400">{"★".repeat(item.rating)}</p>}
        <p className="truncate text-sm font-semibold text-copy-heading">{item.title || item.name}</p>
        {item.kind === "testimonial" && <p className="mt-1 line-clamp-3 text-sm text-copy-body">“{item.text}”</p>}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          {item.shop && <span className="text-xs text-copy-secondary">{item.shop}</span>}
          {item.device && <Badge tone="blue">{item.device === "pc" ? "PC" : item.device === "tab" ? "Tablet" : "Mobile"}</Badge>}
          {item.galleryType && <Badge tone={item.galleryType === "shop" ? "green" : "slate"}>{item.galleryType === "shop" ? "Workspace" : "System"}</Badge>}
          {item.kind === "video" && <Badge tone="slate">{item.steps?.length ?? 0} steps</Badge>}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-end gap-1">
          {confirming ? (
            <span className="flex items-center gap-2 text-sm">
              <button type="button" onClick={() => setConfirming(null)} className="font-medium text-copy-secondary hover:text-slate-800">Cancel</button>
              <button type="button" onClick={onDelete} className="rounded-md bg-red-600 px-2.5 py-1 font-semibold text-white hover:bg-red-700">Delete</button>
            </span>
          ) : (
            <>
              <button type="button" disabled={busy || index === 0} onClick={() => onMove(-1)} className="rounded-md px-2 py-1 text-sm hover:bg-slate-100 disabled:opacity-30" aria-label="Move up">↑ Up</button>
              <button type="button" disabled={busy || index === total-1} onClick={() => onMove(1)} className="rounded-md px-2 py-1 text-sm hover:bg-slate-100 disabled:opacity-30" aria-label="Move down">↓ Down</button>
              <button type="button" disabled={busy} onClick={onEdit} className="rounded-md px-2 py-1 text-sm font-semibold text-copy-accent hover:bg-slate-100">Edit</button>
              <button type="button" disabled={busy} onClick={() => setConfirming(item.id)} className="flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-copy-secondary transition hover:bg-red-50 hover:text-red-600"><Icon name="trash" size={15} /> Remove</button>
            </>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export function ItemsPanel({ kind }) {
  const { items, content, reload } = usePortfolio();
  const toast = useToast();
  const cfg = KINDS[kind];
  const list = items.filter((i) => i.kind === kind);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const [editing, setEditing] = useState(null);
  const formRef = useRef(null);
  const beginEdit = item => { setEditing(item); setError(""); setConfirming(null); setFormKey(k=>k+1); requestAnimationFrame(()=>formRef.current?.scrollIntoView({block:"nearest",behavior:"smooth"})); };
  const cancelEdit = () => { setEditing(null); setError(""); setFormKey(k=>k+1); };
  const initial = name => {
    if (!editing) return undefined;
    if (name === "youtube") return editing.youtube ? `https://www.youtube.com/watch?v=${editing.youtube}` : "";
    if (name === "steps") return editing.steps?.join("\n") ?? "";
    return editing[name] ?? "";
  };
  async function move(item, delta) {
    if (busy) return;
    const ids = list.map(x=>x.id), at=ids.indexOf(item.id), to=at+delta;
    if (at<0 || to<0 || to>=ids.length) return;
    [ids[at],ids[to]]=[ids[to],ids[at]];
    setBusy(true);
    try { await api("/api/admin/portfolio/order",{method:"PUT",body:{kind,ids}}); await reload(); toast("success","Order saved."); }
    catch(err){ toast("error",errMsg(err)); }
    finally { setBusy(false); }
  }

  // Screenshots can target any feature, including ones added in "Features by role".
  const shots = [...new Set([...BRAND_SLOTS, "hero-dashboard", "hero-customer", ...APP_SCREEN_SLOTS.map(([shot]) => shot), ...(content.roles ?? ROLES).flatMap((r) => r.modules.map((m) => m.shot)), ...list.map(i=>i.title).filter(Boolean)])];
  const fields = kind === "screen" ? cfg.fields.map((f) => (f[0] === "title" ? ["title", "Feature", "select", shots.map((s) => [s, s])] : f)) : cfg.fields;

  async function add(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = new FormData(e.currentTarget);
      body.set("kind", kind);
      if (editing && !body.get("file")?.size) body.delete("file");
      const res = await fetch(editing ? `/api/admin/portfolio/${editing.id}` : "/api/admin/portfolio", { method: editing ? "PATCH" : "POST", body, credentials: "same-origin", signal: AbortSignal.timeout(45000) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not save");
      cancelEdit();
      await reload();
      toast("success", editing ? "Updated." : "Added. It is now live on the website.");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  async function remove(item) {
    if (busy) return;
    setBusy(true);
    try {
      await api(`/api/admin/portfolio/${item.id}`, { method: "DELETE" });
      setConfirming(null);
      if (editing?.id === item.id) cancelEdit();
      await reload();
      toast("success", "Removed.");
    } catch (err) {
      toast("error", errMsg(err));
    } finally { setBusy(false); }
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="order-2 xl:order-1">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-copy-heading">{list.length ? `${list.length} added` : "Nothing added yet"}</h3>
          {list.length > 0 ? <Badge tone="green">Showing your content</Badge> : <Badge tone="amber">Showing sample content</Badge>}
        </div>
        {list.length === 0 ? (
          <EmptyState icon="image" title={`No ${cfg.noun}s yet`}>The website shows sample content here until you add your first {cfg.noun}.</EmptyState>
        ) : (
          <ul className={`grid gap-4 ${cfg.image ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2"}`}>
            <AnimatePresence mode="popLayout">
              {list.map((it, index) => (
                <Thumb key={it.id} item={it} cfg={cfg} confirming={confirming === it.id} setConfirming={setConfirming} onDelete={() => remove(it)} onEdit={() => beginEdit(it)} onMove={delta=>move(it,delta)} index={index} total={list.length} busy={busy} />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      <Card title={editing ? `Edit ${cfg.noun}` : `Add a ${cfg.noun}`} className="order-1 xl:sticky xl:top-24 xl:order-2 xl:self-start">
        <form ref={formRef} key={formKey} onSubmit={add} className="flex flex-col gap-4">
          {fields.map(([name, label, type = "text", extra]) => (
            <Field key={name} label={label} htmlFor={`f-${name}`}>
              {type === "file" ? (
                <><ImageDrop name={name} existing={editing?.imageUrl} />{editing && <p className="text-xs text-copy-secondary">Select a new image only to replace the current one.</p>}</>
              ) : type === "select" ? (
                <select id={`f-${name}`} name={name} defaultValue={initial(name)} className="field">{extra.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              ) : type === "textarea" ? (
                <textarea id={`f-${name}`} name={name} defaultValue={initial(name)} rows={3} className="field" placeholder={extra} required={name !== "steps"} />
              ) : (
                <input id={`f-${name}`} name={name} defaultValue={initial(name)} required maxLength={name === "youtube" ? 600 : 120} className="field" placeholder={extra} />
              )}
            </Field>
          ))}
          {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
          <button disabled={busy} className="btn-admin">
            {busy ? (<><Spinner /> Saving…</>) : (editing ? "Save changes" : <><Icon name="plus" size={16} /> Add {cfg.noun}</>)}
          </button>
          {editing && <button type="button" disabled={busy} className="btn-admin-ghost" onClick={cancelEdit}>Cancel edit</button>}
        </form>
      </Card>
    </div>
  );
}
