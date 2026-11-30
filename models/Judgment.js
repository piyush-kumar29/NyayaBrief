import mongoose from "mongoose";

const CitationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    cite: { type: String, required: true },
    statuteOrCourt: { type: String, default: "Supreme Court of India" },
    proposition: { type: String, default: "" },
    paragraphRef: { type: Number, default: 1 },
    verified: { type: Boolean, default: false },
  },
  { _id: false }
);

const HearingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    date: { type: String, required: true },
    purpose: { type: String, required: true },
    courtroom: { type: String, required: true },
    scheduledAt: { type: String, default: "" },
    stage: { type: String, default: "Arguments" },
    presidingOfficer: { type: String, default: "" },
    caseNumber: { type: String, default: "" },
    caseTitle: { type: String, default: "" },
    courtName: { type: String, default: "" },
    isUrgent48h: { type: Boolean, default: false },
  },
  { _id: false }
);

const JudgmentSchema = new mongoose.Schema(
  {
    slugId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    cnrNumber: { type: String, default: "" },
    caseNumber: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    petitioner: { type: String, default: "" },
    respondent: { type: String, default: "" },
    courtName: {
      type: String,
      required: true,
      trim: true,
    },
    district: { type: String, default: "Delhi" },
    state: { type: String, default: "Delhi" },
    benchType: {
      type: String,
      required: true,
      trim: true,
    },
    division: { type: String, default: "Commercial" },
    presidingOfficer: { type: String, default: "" },
    judgmentDate: {
      type: String,
      required: true,
    },
    pageCount: { type: Number, default: 24 },
    readTimeSavedMins: { type: Number, default: 30 },
    status: { type: String, default: "Summarized" },
    outcome: { type: String, default: "Allowed" },
    rawText: {
      type: String,
      default: "",
    },
    summaries: {
      en: { type: String, default: "" },
      hi: { type: String, default: "" },
      hinglish: { type: String, default: "" },
    },
    keyLegalPoints: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    legalBrief: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    plainEnglish: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    paragraphs: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    legalPoints: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    citations: {
      type: [CitationSchema],
      default: [],
    },
    similarJudgments: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    translations: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    hearings: {
      type: [HearingSchema],
      default: [],
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Judgment =
  mongoose.models.Judgment || mongoose.model("Judgment", JudgmentSchema);

export default Judgment;
