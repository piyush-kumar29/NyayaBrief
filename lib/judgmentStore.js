import fs from "node:fs";
import path from "node:path";
import { MOCK_HEARINGS, MOCK_JUDGMENTS } from "./mockData";

const DATA_DIR = path.join(process.cwd(), ".data");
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

export function getAllJudgments() {
  const list = readJsonStore(JUDGMENTS_FILE, MOCK_JUDGMENTS);
  return list.map((item) => {
    const seedMatch = MOCK_JUDGMENTS.find((m) => m.id === item.id);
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
  });
}

export function getJudgmentByIdFromStore(id) {
  const all = getAllJudgments();
  return all.find((j) => j.id === id);
}

export function addJudgmentToStore(judgment) {
  const all = getAllJudgments();
  const updated = [judgment, ...all.filter((j) => j.id !== judgment.id)];
  writeJsonStore(JUDGMENTS_FILE, updated);
  return judgment;
}

export function toggleCitationVerificationInStore(judgmentId, citationId) {
  const all = getAllJudgments();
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

export function getAllHearings() {
  return readJsonStore(HEARINGS_FILE, MOCK_HEARINGS);
}

export function getHearingsByJudgmentId(judgmentId) {
  return getAllHearings().filter((h) => h.judgmentId === judgmentId);
}

export function addHearingToStore(hearing) {
  const all = getAllHearings();
  const updated = [hearing, ...all];
  writeJsonStore(HEARINGS_FILE, updated);
  return hearing;
}

export function cacheJudgmentTranslationInStore(judgmentId, lang, content) {
  const all = getAllJudgments();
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
