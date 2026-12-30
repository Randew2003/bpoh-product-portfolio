/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import crypto from "node:crypto";
import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { ApiError, isObjectId, parseBody } from "../lib/api.js";
import { connectDb, hasDb } from "../lib/db.js";
import { logActivity } from "../lib/activity.js";
import { parseVideoUrl } from "../lib/media-utils.js";
import { deleteCloudinaryAsset, uploadImageBuffer } from "../lib/cloudinary.js";
import { PortfolioItem } from "../models/PortfolioItem.js";
import { brandSettings, themeSettings, labelSettings, contactSettings } from "../lib/portfolio-settings.js";
import { Settings } from "../models/Settings.js";
import { toSettingsDTO } from "../lib/dto.js";
import { PLANS, COMPARE } from "../../frontend/src/components/bpoh/portfolioData.js";
import { remapComparison } from "../../frontend/src/components/bpoh/comparison.js";
import { PortfolioContent } from "../models/PortfolioContent.js";

const MAX_BYTES = 2 * 1024 * 1024;

const toDTO = (d) => ({
  id: String(d._id),
  kind: d.kind,
  title: d.title,
  name: d.name,
  shop: d.shop,
  text: d.text,
  rating: d.rating,
  galleryType: d.galleryType,
  device: d.device,
  youtube: d.youtube,
  steps: d.steps ?? [],
  displayOrder: d.displayOrder ?? 0,
  imageUrl: d.image?.url || (d.image?.contentType ? `/api/portfolio/image/${d._id}` : ""),
});

// ---- public: what the home page shows, and the stored images
export const publicRouter = Router();

async function readPortfolio() {
  await connectDb();
  const [docs, stored, settings] = await Promise.all([
    PortfolioItem.find().select("-image.data").sort({ displayOrder: 1, createdAt: 1, _id: 1 }).lean(),
    PortfolioContent.findOne({ key: "main" }).lean(),
    Settings.findOne({ key: "main" }).lean(),
  ]);
  return { items: docs.map(toDTO), content: stored?.sections ?? {}, settings: settings ? toSettingsDTO(settings) : null };
}
publicRouter.get("/portfolio", async (req, res) => {
  if (!hasDb()) return res.json({ items: [], content: {}, settings: null });
  try { res.json(await readPortfolio()); }
  catch (err) {
    console.error("[portfolio]", err.message);
    res.json({ items: [], content: {}, settings: null });
  }
});

publicRouter.get("/portfolio/image/:id", async (req, res) => {
  if (!isObjectId(req.params.id)) throw new ApiError(404, "Not found");
  await connectDb();
  const doc = await PortfolioItem.findById(req.params.id).select("image").lean();
  if (!doc?.image?.data) throw new ApiError(404, "Not found");
  res.set({ "Content-Type": doc.image.contentType, "Cache-Control": "public, max-age=86400" });
  res.send(Buffer.from(doc.image.data.buffer ?? doc.image.data));
});

// ---- admin
const router = Router();
router.get("/content", async (req, res) => res.json(await readPortfolio()));

const uploader = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_BYTES, files: 1 } }).single("file");
const receive = (req, res, next) =>
  uploader(req, res, (err) => {
    if (!err) return next();
    next(err instanceof multer.MulterError ? new ApiError(400, err.code === "LIMIT_FILE_SIZE" ? "Image must be 2 MB or smaller" : err.message) : err);
  });

/** Content type from the file's first bytes, never from what the browser claims. SVG is refused on purpose. */
function sniffImage(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return "image/png";
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "image/webp";
  return null;
}

const s = (max) => z.string().trim().min(1, "Fill in every field").max(max);
const yt = z.string().trim().refine((v) => parseVideoUrl(v)?.source === "youtube", "Use a YouTube link");
const schema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("client"), name: s(80) }),
  z.object({ kind: z.literal("gallery"), title: s(80), galleryType: z.enum(["system", "shop"]) }),
  z.object({ kind: z.literal("testimonial"), name: s(80), shop: s(80), rating: z.coerce.number().int().min(1).max(5), text: s(400) }),
  z.object({ kind: z.literal("video"), title: s(100), youtube: yt, steps: z.string().max(600).optional() }),
  z.object({ kind: z.literal("voice"), name: s(80), shop: s(80), youtube: yt }),
  z.object({ kind: z.literal("screen"), title: s(60), device: z.enum(["pc", "tab", "mobile"]) }),
]);

router.post("/", receive, async (req, res) => {
  const body = parseBody(req, schema);
  const doc = { ...body };
  let uploadedImage = null;
  if (body.kind === "client" || body.kind === "gallery" || body.kind === "screen") {
    const type = req.file ? sniffImage(req.file.buffer) : null;
    if (!type) throw new ApiError(400, "Choose a JPG, PNG or WebP image");
    const publicId = `bpoh-${crypto.randomUUID()}`;
    uploadedImage = await uploadImageBuffer(req.file.buffer, type, publicId);
    doc.image = {
      url: uploadedImage.url,
      publicId: uploadedImage.publicId,
      resourceType: uploadedImage.resourceType,
      contentType: type,
    };
  }
  if (body.youtube) doc.youtube = parseVideoUrl(body.youtube).externalId;
  if (body.kind === "video") doc.steps = (body.steps ?? "").split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 6);

  let saved;
  let replacedScreens = [];
  try {
    await connectDb();
    if (body.kind === "screen") {
      replacedScreens = await PortfolioItem.find({ kind: "screen", title: body.title, device: body.device })
        .select("image.publicId image.resourceType")
        .lean();
    }
    const last = await PortfolioItem.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
    doc.displayOrder = (last?.displayOrder ?? -1) + 1;
    saved = await PortfolioItem.create(doc);
  } catch (err) {
    if (uploadedImage) {
      try {
        await deleteCloudinaryAsset(uploadedImage.publicId, uploadedImage.resourceType);
      } catch (cleanupErr) {
        console.error("[cloudinary] failed to clean up an unrecorded portfolio image", cleanupErr.message);
      }
    }
    throw err;
  }
  if (body.kind === "screen" && replacedScreens.length) {
    await PortfolioItem.deleteMany({ kind: "screen", title: body.title, device: body.device, _id: { $ne: saved._id } });
    for (const old of replacedScreens) {
      if (!old.image?.publicId) continue;
      try {
        await deleteCloudinaryAsset(old.image.publicId, old.image.resourceType || "image");
      } catch (err) {
        console.error("[cloudinary] failed to clean up a replaced portfolio image", err.message);
      }
    }
  }
  await logActivity(req.admin.email, "portfolio-created", "portfolio", String(saved._id), `${body.kind}: ${body.title ?? body.name}`);
  res.status(201).json({ item: toDTO(saved.toObject()) });
});

// ---- editable text sections (prices, plans, stats, ...). Shapes are checked so a bad save cannot break the page.
const str = z.string().max(600);
const tuple3 = z.tuple([str, str, str]);
const num = z.number().min(0).max(100000000).nullable();
export const SECTIONS = {
  brand: brandSettings,
  theme: themeSettings,
  labels: labelSettings,
  contact: contactSettings,
  hero: z.object({ headline: str, sub: str }),
  stats: z.array(tuple3).max(8),
  plans: z
    .array(z.object({ id: str, emoji: str, name: str, lkr: num, usd: num, for: str, features: z.array(str).max(20), popular: z.boolean().optional() }))
    .min(1).max(6).refine(plans => plans.every(p => /^[a-z0-9_-]+$/i.test(p.id)) && new Set(plans.map(p => p.id)).size === plans.length, "Each workspace needs a unique ID (letters, numbers, hyphens or underscores)"),
  compare: z.array(z.array(z.union([str, z.boolean()])).min(2).max(8)).max(40),
  why: z.array(tuple3).max(12),
  stack: z.array(z.object({ group: str, items: z.array(z.tuple([str, str])).max(12) })).max(8),
  about: z.object({ about: z.string().max(2000), values: z.array(tuple3).max(6), websites: z.array(z.object({ name: str, url: str })).max(4) }),
  roles: z
    .array(
      z.object({
        id: str, emoji: str, name: str, intro: str,
        modules: z.array(z.object({ emoji: str, title: str, shot: str, desc: str, subtopics: z.array(str).max(10), steps: z.array(str).max(8) })).max(12),
      }),
    )
    .max(10),
};
const sectionOf = (req) => {
  if (!Object.hasOwn(SECTIONS, req.params.section)) throw new ApiError(404, "Unknown section");
  return req.params.section;
};

router.put("/content/:section", async (req, res) => {
  const name = sectionOf(req);
  const data = SECTIONS[name].parse(req.body?.data);
  await connectDb();
  const updates = { [`sections.${name}`]: data };
  if (name === "plans" || name === "compare") {
    const sections = (await PortfolioContent.findOne({ key: "main" }).lean())?.sections ?? {};
    const previousPlans = sections.plans ?? PLANS;
    if (name === "plans") {
      const previousRows = sections.compare ?? remapComparison(COMPARE, PLANS, previousPlans);
      updates["sections.compare"] = remapComparison(previousRows, previousPlans, data);
    } else if (data.some(row => row.length !== previousPlans.length + 1)) {
      throw new ApiError(400, "Comparison columns must match the current workspaces. Reopen the editor and try again.");
    }
  }
  await PortfolioContent.updateOne({ key: "main" }, { $set: updates }, { upsert: true });
  await logActivity(req.admin.email, "portfolio-content-saved", "portfolio", name, name);
  res.json({ ok: true });
});

// Back to the built-in default for that section.
router.delete("/content/:section", async (req, res) => {
  const name = sectionOf(req);
  await connectDb();
  const change = { $unset: { [`sections.${name}`]: "" } };
  if (name === "plans") {
    const sections = (await PortfolioContent.findOne({ key: "main" }).lean())?.sections ?? {};
    if (sections.compare) change.$set = { "sections.compare": remapComparison(sections.compare, sections.plans ?? PLANS, PLANS) };
  }
  await PortfolioContent.updateOne({ key: "main" }, change);
  await logActivity(req.admin.email, "portfolio-content-reset", "portfolio", name, name);
  res.json({ ok: true });
});

const mediaOrder = z.object({
  kind: z.enum(["client","gallery","screen","testimonial","video","voice"]),
  ids: z.array(z.string().regex(/^[a-f0-9]{24}$/i)).max(1000),
}).refine(({ ids }) => new Set(ids).size === ids.length, "Duplicate media IDs");
router.put("/order", async (req,res) => {
  const { kind, ids } = parseBody(req, mediaOrder);
  await connectDb();
  const current = await PortfolioItem.find({ kind }).select("_id").lean();
  const expected = new Set(current.map(x => String(x._id)));
  if (ids.length !== expected.size || ids.some(id => !expected.has(id))) throw new ApiError(409, "Media changed. Refresh the list and try again.");
  if (ids.length) await PortfolioItem.bulkWrite(ids.map((id,displayOrder) => ({ updateOne: { filter: { _id:id, kind }, update: { $set: { displayOrder } } } })));
  await logActivity(req.admin.email,"portfolio-reordered","portfolio",kind,kind);
  res.json({ ok:true });
});

router.patch("/:id", receive, async (req,res) => {
  if (!isObjectId(req.params.id)) throw new ApiError(404,"Not found");
  const body = parseBody(req,schema);
  await connectDb();
  const doc = await PortfolioItem.findById(req.params.id);
  if (!doc) throw new ApiError(404,"Not found");
  if (doc.kind !== body.kind) throw new ApiError(400,"Media type cannot be changed");
  if (body.kind === "screen") {
    const other = await PortfolioItem.findOne({ kind:"screen", title:body.title, device:body.device, _id:{ $ne:doc._id } }).lean();
    if (other) throw new ApiError(409,"That screenshot slot already has an image. Replace it from its own card.");
  }
  if (req.file && !["client","gallery","screen"].includes(body.kind)) throw new ApiError(400,"This item does not accept images");
  const updates = { ...body };
  if (body.youtube) updates.youtube = parseVideoUrl(body.youtube).externalId;
  if (body.kind === "video") updates.steps = (body.steps ?? "").split("\n").map(x=>x.trim()).filter(Boolean).slice(0,6);
  const oldImage = doc.image?.publicId ? { publicId:doc.image.publicId, resourceType:doc.image.resourceType || "image" } : null;
  let upload = null;
  try {
    if (req.file) {
      const type = sniffImage(req.file.buffer);
      if (!type) throw new ApiError(400,"Choose a JPG, PNG or WebP image");
      upload = await uploadImageBuffer(req.file.buffer,type,`bpoh-${crypto.randomUUID()}`);
      updates.image = { url:upload.url, publicId:upload.publicId, resourceType:upload.resourceType, contentType:type };
    }
    const updated = await PortfolioItem.findOneAndUpdate({ _id:doc._id, kind:body.kind },{ $set:updates },{ new:true, runValidators:true }).lean();
    if (!updated) throw new ApiError(404,"Not found");
    if (upload && oldImage) {
      try { await deleteCloudinaryAsset(oldImage.publicId,oldImage.resourceType); }
      catch (err) { console.error("[cloudinary] old image cleanup failed",err.message); }
    }
    await logActivity(req.admin.email,"portfolio-edited","portfolio",String(doc._id),body.kind);
    res.json({ item:toDTO(updated) });
  } catch (error) {
    if (upload) {
      try { await deleteCloudinaryAsset(upload.publicId,upload.resourceType); }
      catch (err) { console.error("[cloudinary] new image cleanup failed",err.message); }
    }
    throw error;
  }
});

router.delete("/:id", async (req, res) => {
  if (!isObjectId(req.params.id)) throw new ApiError(404, "Not found");
  await connectDb();
  const doc = await PortfolioItem.findById(req.params.id);
  if (!doc) throw new ApiError(404, "Not found");
  if (doc.image?.publicId) {
    await deleteCloudinaryAsset(doc.image.publicId, doc.image.resourceType || "image");
  }
  await doc.deleteOne();
  await logActivity(req.admin.email, "portfolio-deleted", "portfolio", req.params.id, `${doc.kind}: ${doc.title ?? doc.name}`);
  res.json({ ok: true });
});

export default router;
