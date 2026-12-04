import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { Judgment } from "@/models/Judgment";
import {
  buildMockHearings,
  buildMockJudgments,
  isWithin48Hours,
  MOCK_JUDGMENTS,
} from "./mockData";

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "nyayabrief-data")
  : path.join(process.cwd(), ".data");
const JUDGMENTS_FILE = path.join(DATA_DIR, "judgments.json");
const HEARINGS_FILE = path.join(DATA_DIR, "hearings.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonStore(filePath, seed) {
  ensureDataDir();
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(seed, null, 2), "utf8");
    return [...seed];
  }
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    fs.writeFileSync(filePath, JSON.stringify(seed, null, 2), "utf8");
    return [...seed];
  } catch {
    fs.writeFileSync(filePath, JSON.stringify(seed, null, 2), "utf8");
    return [...seed];
  }
}

function writeJsonStore(filePath, data) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

function mergeSeedTranslations(item) {
  const id = item.id || item.slugId;
  const seedMatch = MOCK_JUDGMENTS.find((m) => m.id === id);
  if (!seedMatch?.translations) return item;
  return {
    ...item,
    translations: {
      hi: {
        ...(item.translations?.hi || {}),
        ...seedMatch.translations.hi,
      },
      hinglish: {
        ...(item.translations?.hinglish || {}),
        ...seedMatch.translations.hinglish,
      },
    },
  };
}

/**
 * @param {any} doc
 */
function serializeJudgmentDoc(doc) {
  if (!doc) return undefined;
  const id = doc.slugId || String(doc._id || doc.id);
  const base = {
    id,
    cnrNumber: doc.cnrNumber || id.toUpperCase(),
    caseNumber: doc.caseNumber,
    title: doc.title,
    petitioner: doc.petitioner || "",
    respondent: doc.respondent || "",
    courtName: doc.courtName,
    district: doc.district || "Delhi",
    state: doc.state || "Delhi",
    division: doc.division || doc.benchType || "Commercial",
    benchType: doc.benchType || doc.division || "Commercial",
    presidingOfficer: doc.presidingOfficer || "",
    judgmentDate: doc.judgmentDate,
    pageCount: doc.pageCount ?? 24,
    readTimeSavedMins: doc.readTimeSavedMins ?? 30,
    status: doc.status || "Summarized",
    outcome: doc.outcome || "Allowed",
    rawText: doc.rawText || "",
    summaries: doc.summaries || { en: "", hi: "", hinglish: "" },
    legalBrief: doc.legalBrief || {},
    plainEnglish: doc.plainEnglish || {},
    paragraphs: doc.paragraphs || [],
    legalPoints:
      doc.legalPoints?.length > 0
        ? doc.legalPoints
        : doc.keyLegalPoints || [],
    citations: doc.citations || [],
    similarJudgments: doc.similarJudgments || [],
    translations: doc.translations || {},
  };
  return mergeSeedTranslations(base);
}

/**
 * @param {any} judgment
 * @param {string | undefined} uploadedBy
 */
function toJudgmentDocPayload(judgment, uploadedBy) {
  const hearings = (judgment.hearings || []).map((h) => ({
    id: h.id,
    date: h.date || h.scheduledAt,
    purpose: h.purpose,
    courtroom: h.courtroom || h.courtRoom || "Court Room 01",
    scheduledAt: h.scheduledAt || h.date,
    stage: h.stage || "Arguments",
    presidingOfficer: h.presidingOfficer || judgment.presidingOfficer || "",
    caseNumber: h.caseNumber || judgment.caseNumber,
    caseTitle: h.caseTitle || judgment.title,
    courtName: h.courtName || judgment.courtName,
    isUrgent48h: Boolean(h.isUrgent48h),
  }));

  /** @type {any} */
  const payload = {
    slugId: judgment.id,
    cnrNumber: judgment.cnrNumber,
    caseNumber: judgment.caseNumber,
    title: judgment.title,
    petitioner: judgment.petitioner,
    respondent: judgment.respondent,
    courtName: judgment.courtName,
    district: judgment.district,
    state: judgment.state,
    benchType: judgment.division || "Commercial",
    division: judgment.division || "Commercial",
    presidingOfficer: judgment.presidingOfficer,
    judgmentDate: judgment.judgmentDate,
    pageCount: judgment.pageCount,
    readTimeSavedMins: judgment.readTimeSavedMins,
    status: judgment.status,
    outcome: judgment.outcome,
    rawText:
      judgment.rawText ||
      (judgment.paragraphs || []).map((p) => p.text).join("\n\n"),
    summaries: {
      en: judgment.legalBrief?.ratioDecidendi || "",
      hi: judgment.translations?.hi?.executiveSummary || "",
      hinglish: judgment.translations?.hinglish?.executiveSummary || "",
    },
    keyLegalPoints: judgment.legalPoints || [],
    legalBrief: judgment.legalBrief,
    plainEnglish: judgment.plainEnglish,
    paragraphs: judgment.paragraphs || [],
    legalPoints: judgment.legalPoints || [],
    citations: judgment.citations || [],
    similarJudgments: judgment.similarJudgments || [],
    translations: judgment.translations || {},
    hearings,
  };

  if (uploadedBy && mongoose.Types.ObjectId.isValid(uploadedBy)) {
    payload.uploadedBy = new mongoose.Types.ObjectId(uploadedBy);
  }

  return payload;
}

function buildJudgmentQuery(id) {
  if (mongoose.Types.ObjectId.isValid(id)) {
    return { $or: [{ slugId: id }, { _id: id }] };
  }
  return { slugId: id };
}

const SEED_HEARING_IDS = new Set(["hr-1", "hr-2", "hr-3", "hr-4", "hr-5"]);

async function ensureMongoJudgmentsSeeded() {
  const nowMs = Date.now();
  const freshJudgments = buildMockJudgments(nowMs);
  const freshHearings = buildMockHearings(nowMs);
  const count = await Judgment.countDocuments();

  if (count === 0) {
    const docs = freshJudgments.map((j) => {
      const linkedHearings = freshHearings.filter((h) => h.judgmentId === j.id);
      return toJudgmentDocPayload({ ...j, hearings: linkedHearings }, undefined);
    });

    await Judgment.insertMany(docs, { ordered: false }).catch(() => {});
    return;
  }

  const seedSlugIds = freshJudgments.map((j) => j.id);
  const seedDocs = await Judgment.find({ slugId: { $in: seedSlugIds } });
  const freshHearingById = new Map(freshHearings.map((h) => [h.id, h]));
  const freshJudgmentById = new Map(freshJudgments.map((j) => [j.id, j]));

  for (const doc of seedDocs) {
    let dirty = false;
    const freshJ = freshJudgmentById.get(doc.slugId);
    const updatedHearings = (doc.hearings || []).map((h) => {
      const plain = typeof h.toObject === "function" ? h.toObject() : { ...h };
      if (!SEED_HEARING_IDS.has(plain.id)) return plain;
      const existingTime = new Date(plain.scheduledAt || plain.date).getTime();
      if (!Number.isFinite(existingTime) || existingTime < nowMs) {
        const replacement = freshHearingById.get(plain.id);
        if (replacement) {
          dirty = true;
          return {
            ...plain,
            date: replacement.scheduledAt,
            scheduledAt: replacement.scheduledAt,
            isUrgent48h: isWithin48Hours(replacement.scheduledAt, nowMs),
          };
        }
      }
      return plain;
    });

    if (dirty) {
      doc.hearings = updatedHearings;
      if (freshJ?.judgmentDate) {
        doc.judgmentDate = freshJ.judgmentDate;
      }
      await doc.save();
    }
  }
}

function normalizeHearingOut(doc, h) {
  const scheduledAt = h.scheduledAt || h.date;
  return {
    id: h.id,
    judgmentId: doc.slugId || String(doc._id),
    caseNumber: h.caseNumber || doc.caseNumber,
    caseTitle: h.caseTitle || doc.title,
    courtName: h.courtName || doc.courtName,
    courtRoom: h.courtroom || h.courtRoom || "Court Room 01",
    purpose: h.purpose,
    scheduledAt,
    presidingOfficer: h.presidingOfficer || doc.presidingOfficer,
    stage: h.stage || "Arguments",
    isUrgent48h: isWithin48Hours(scheduledAt),
  };
}

export async function getAllJudgments() {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const docs = await Judgment.find({}).sort({ createdAt: -1 }).lean();
    return docs.map(serializeJudgmentDoc);
  }

  const list = readJsonStore(JUDGMENTS_FILE, buildMockJudgments());
  return list.map(mergeSeedTranslations);
}

/**
 * @param {string} id
 */
export async function getJudgmentByIdFromStore(id) {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const doc = await Judgment.findOne(buildJudgmentQuery(id)).lean();
    return serializeJudgmentDoc(doc);
  }

  const all = await getAllJudgments();
  return all.find((j) => j.id === id);
}

/**
 * @param {any} judgment
 * @param {string} [uploadedBy]
 */
export async function addJudgmentToStore(judgment, uploadedBy) {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const payload = toJudgmentDocPayload(judgment, uploadedBy);
    const saved = await Judgment.findOneAndUpdate(
      { slugId: judgment.id },
      { $set: payload },
      { upsert: true, new: true }
    ).lean();
    return serializeJudgmentDoc(saved);
  }

  const all = await getAllJudgments();
  const updated = [judgment, ...all.filter((j) => j.id !== judgment.id)];
  writeJsonStore(JUDGMENTS_FILE, updated);
  return judgment;
}

/**
 * @param {string} judgmentId
 * @param {string} citationId
 */
export async function toggleCitationVerificationInStore(judgmentId, citationId) {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const doc = await Judgment.findOne(buildJudgmentQuery(judgmentId));
    if (!doc) return undefined;

    const updatedCitations = doc.citations.map((c) => {
      const plain = typeof c.toObject === "function" ? c.toObject() : { ...c };
      return plain.id === citationId
        ? { ...plain, verified: !plain.verified }
        : plain;
    });
    const allVerified = updatedCitations.every((c) => c.verified);

    doc.citations = updatedCitations;
    doc.status = allVerified ? "Citations Verified" : "Needs Review";
    await doc.save();

    return serializeJudgmentDoc(doc.toObject());
  }

  const all = await getAllJudgments();
  const idx = all.findIndex((j) => j.id === judgmentId);
  if (idx === -1) return undefined;

  const target = all[idx];
  const updatedCitations = target.citations.map((c) =>
    c.id === citationId ? { ...c, verified: !c.verified } : c
  );
  const allVerified = updatedCitations.every((c) => c.verified);

  const updatedJudgment = {
    ...target,
    citations: updatedCitations,
    status: allVerified ? "Citations Verified" : "Needs Review",
  };

  all[idx] = updatedJudgment;
  writeJsonStore(JUDGMENTS_FILE, all);
  return updatedJudgment;
}

export async function getAllHearings() {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const docs = await Judgment.find(
      { "hearings.0": { $exists: true } },
      { slugId: 1, caseNumber: 1, title: 1, courtName: 1, presidingOfficer: 1, hearings: 1 }
    ).lean();

    const flattened = [];
    for (const doc of docs) {
      for (const h of doc.hearings || []) {
        flattened.push(normalizeHearingOut(doc, h));
      }
    }
    return flattened.sort((a, b) =>
      String(a.scheduledAt).localeCompare(String(b.scheduledAt))
    );
  }

  const nowMs = Date.now();
  const freshHearings = buildMockHearings(nowMs);
  const stored = readJsonStore(HEARINGS_FILE, freshHearings);
  const freshById = new Map(freshHearings.map((h) => [h.id, h]));
  let refreshed = false;

  const normalized = stored.map((h) => {
    if (SEED_HEARING_IDS.has(h.id)) {
      const time = new Date(h.scheduledAt).getTime();
      if (!Number.isFinite(time) || time < nowMs) {
        const replacement = freshById.get(h.id);
        if (replacement) {
          refreshed = true;
          return replacement;
        }
      }
    }
    return { ...h, isUrgent48h: isWithin48Hours(h.scheduledAt, nowMs) };
  });

  if (refreshed) {
    writeJsonStore(HEARINGS_FILE, normalized);
  }

  return normalized.sort((a, b) =>
    String(a.scheduledAt).localeCompare(String(b.scheduledAt))
  );
}

/**
 * @param {string} judgmentId
 */
export async function getHearingsByJudgmentId(judgmentId) {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const doc = await Judgment.findOne(buildJudgmentQuery(judgmentId), {
      slugId: 1,
      caseNumber: 1,
      title: 1,
      courtName: 1,
      presidingOfficer: 1,
      hearings: 1,
    }).lean();
    if (!doc) return [];
    return (doc.hearings || []).map((h) => normalizeHearingOut(doc, h));
  }

  const all = await getAllHearings();
  return all.filter((h) => h.judgmentId === judgmentId);
}

/**
 * @param {any} hearing
 */
export async function addHearingToStore(hearing) {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const doc = await Judgment.findOne(buildJudgmentQuery(hearing.judgmentId));
    if (doc) {
      const embedded = {
        id: hearing.id,
        date: hearing.scheduledAt,
        purpose: hearing.purpose,
        courtroom: hearing.courtRoom || "Court Room 01",
        scheduledAt: hearing.scheduledAt,
        stage: hearing.stage || "Arguments",
        presidingOfficer: hearing.presidingOfficer || doc.presidingOfficer,
        caseNumber: hearing.caseNumber || doc.caseNumber,
        caseTitle: hearing.caseTitle || doc.title,
        courtName: hearing.courtName || doc.courtName,
        isUrgent48h: Boolean(hearing.isUrgent48h),
      };
      doc.hearings.unshift(embedded);
      await doc.save();
    }
    return hearing;
  }

  const all = await getAllHearings();
  const updated = [hearing, ...all];
  writeJsonStore(HEARINGS_FILE, updated);
  return hearing;
}

/**
 * @param {string} judgmentId
 * @param {"hi" | "hinglish"} lang
 * @param {any} content
 */
export async function cacheJudgmentTranslationInStore(judgmentId, lang, content) {
  const conn = await connectToDatabase();
  if (conn) {
    await ensureMongoJudgmentsSeeded();
    const doc = await Judgment.findOne(buildJudgmentQuery(judgmentId));
    if (!doc) return undefined;

    doc.translations = {
      ...(doc.translations || {}),
      [lang]: content,
    };
    doc.summaries = {
      en: doc.summaries?.en || doc.legalBrief?.ratioDecidendi || "",
      hi:
        lang === "hi"
          ? content?.executiveSummary || doc.summaries?.hi || ""
          : doc.summaries?.hi || "",
      hinglish:
        lang === "hinglish"
          ? content?.executiveSummary || doc.summaries?.hinglish || ""
          : doc.summaries?.hinglish || "",
    };
    doc.markModified("translations");
    await doc.save();
    return serializeJudgmentDoc(doc.toObject());
  }

  const all = await getAllJudgments();
  const idx = all.findIndex((j) => j.id === judgmentId);
  if (idx === -1) return undefined;

  const target = all[idx];
  const updatedJudgment = {
    ...target,
    translations: {
      ...(target.translations || {}),
      [lang]: content,
    },
  };

  all[idx] = updatedJudgment;
  writeJsonStore(JUDGMENTS_FILE, all);
  return updatedJudgment;
}
