"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ChevronUp,
  ChevronDown,
  ArrowLeft,
  CheckCircle2,
  Circle,
  CalendarPlus,
  MapPin,
  BookOpen,
  Sparkles,
  Lock,
  Volume2,
  Square,
} from "lucide-react";
import { formatIndianDateTime, isWithin48Hours } from "@/lib/mockData";
import { getUiCopy } from "@/lib/i18n";
import { useReadingLanguage } from "@/context/LanguageContext";
import { useSpeechBrief } from "@/hooks/useSpeechBrief";
import { toggleCitationVerificationAction } from "@/app/actions/judgmentActions";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ScheduleHearingDrawer } from "./ScheduleHearingDrawer";
import { CertifiedSealTransition } from "./CertifiedSealTransition";
import { JudicialStampOverlay } from "./JudicialStampOverlay";

const TABS = [
  { key: "summary", label: "Summary" },
  { key: "legalPoints", label: "Key Legal Points" },
  { key: "citations", label: "Citations & Statutes" },
  { key: "similar", label: "Similar Judgments" },
  { key: "hearings", label: "Linked Hearings" },
];

function AudioWaveform() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-end gap-[2px] h-3.5 px-0.5"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          animate={{ height: ["30%", "100%", "40%", "85%", "30%"] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.12,
            ease: "easeInOut",
          }}
          className="w-[2px] rounded-full bg-[#E87A00]"
        />
      ))}
    </span>
  );
}

function MatchRing({ percent }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(6,39,43,0.14)"
          strokeWidth="3"
        />
        <motion.circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#E87A00"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-semibold text-[#06272B] tabular-nums">
        {percent}%
      </span>
    </div>
  );
}

function renderParagraphText(text, highlights, searchQuery) {
  const q = searchQuery.trim();
  const segments = [];

  if (!highlights || highlights.length === 0) {
    segments.push({ text, isHighlight: false });
  } else {
    let cursor = 0;
    const sorted = highlights
      .map((h) => ({ ...h, idx: text.indexOf(h.phrase) }))
      .filter((h) => h.idx !== -1)
      .sort((a, b) => a.idx - b.idx);

    for (const h of sorted) {
      if (h.idx > cursor) {
        segments.push({
          text: text.slice(cursor, h.idx),
          isHighlight: false,
        });
      }
      segments.push({
        text: text.slice(h.idx, h.idx + h.phrase.length),
        isHighlight: true,
        note: h.note,
      });
      cursor = h.idx + h.phrase.length;
    }
    if (cursor < text.length) {
      segments.push({
        text: text.slice(cursor),
        isHighlight: false,
      });
    }
  }

  if (!q) {
    return segments.map((seg, i) =>
      seg.isHighlight ? (
        <mark
          key={i}
          title={seg.note}
          className="bg-[#E87A00]/20 text-[#06272B] border-b border-[#E87A00] px-1 rounded-[2px]"
        >
          {seg.text}
        </mark>
      ) : (
        <span key={i}>{seg.text}</span>
      )
    );
  }

  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const qLower = q.toLowerCase();

  return segments.map((seg, i) => {
    const parts = seg.text.split(regex);
    return (
      <span
        key={i}
        title={seg.note}
        className={
          seg.isHighlight
            ? "bg-[#E87A00]/20 border-b border-[#E87A00] px-1 rounded-[2px]"
            : undefined
        }
      >
        {parts.map((part, j) =>
          part.toLowerCase() === qLower ? (
            <mark
              key={j}
              className="bg-[#06272B] text-[#F2B863] px-0.5 rounded-[2px]"
            >
              {part}
            </mark>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export function CaseDetailView({
  initialJudgment,
  initialHearings,
  allJudgments,
  user,
  isFreshUpload = false,
}) {
  const { language, setLanguage } = useReadingLanguage();
  const t = getUiCopy(language).caseDetail;

  const [activeTab, setActiveTab] = useState("summary");
  const [summaryMode, setSummaryMode] = useState("legal");
  const [showOriginalOrder, setShowOriginalOrder] = useState(false);
  const [docSearch, setDocSearch] = useState("");
  const [activeMatchParaIdx, setActiveMatchParaIdx] = useState(0);
  const [flashedPara, setFlashedPara] = useState(
    /** @type {number | null} */ (null)
  );

  const [verifiedMap, setVerifiedMap] = useState(() =>
    Object.fromEntries(initialJudgment.citations.map((c) => [c.id, c.verified]))
  );
  const [optimisticVerifiedMap, addOptimisticToggle] = useOptimistic(
    verifiedMap,
    (state, citationId) => ({
      ...state,
      [citationId]: !state[citationId],
    })
  );
  const [, startVerifyTransition] = useTransition();

  const [citationError, setCitationError] = useState("");
  const [hearings, setHearings] = useState(initialHearings);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [translations, setTranslations] = useState(
    () => initialJudgment.translations || {}
  );
  const [isTranslating, setIsTranslating] = useState(false);

  const { isSpeaking, toggleSpeech, stopSpeech } = useSpeechBrief([
    language,
    summaryMode,
  ]);

  const [stampLabel, setStampLabel] = useState("");
  const [stampKey, setStampKey] = useState(0);

  const fireStamp = useCallback((label) => {
    setStampLabel(label);
    setStampKey((k) => k + 1);
  }, []);

  const handleSealComplete = useCallback(() => {
    if (isFreshUpload) {
      fireStamp(t.stamps.distilled);
    }
  }, [isFreshUpload, fireStamp, t.stamps.distilled]);

  const paraRefs = useRef(
    /** @type {Record<number, HTMLDivElement | null>} */ ({})
  );

  const canVerifyCitations =
    user?.role === "Court Official" || user?.role === "Admin";

  useEffect(() => {
    if (language === "en") return;
    const existing = translations[language];
    if (
      existing &&
      existing.overview &&
      existing.issuesFramed &&
      existing.operativeOrder &&
      existing.paragraphs
    ) {
      return;
    }

    let cancelled = false;
    const run = async () => {
      setIsTranslating(true);
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            judgmentId: initialJudgment.id,
            targetLang: language,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && data.translation) {
            setTranslations((prev) => ({
              ...prev,
              [language]: data.translation,
            }));
          }
        }
      } catch {
        // Fallback handled gracefully
      } finally {
        if (!cancelled) setIsTranslating(false);
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [language, translations, initialJudgment.id]);

  const activeLocalized =
    language === "en" ? undefined : translations[language];

  const readerParagraphs = useMemo(() => {
    if (
      language !== "en" &&
      !showOriginalOrder &&
      activeLocalized?.paragraphs?.length
    ) {
      const origByNum = new Map(
        initialJudgment.paragraphs.map((p) => [p.num, p])
      );
      return activeLocalized.paragraphs.map((lp) => {
        const orig = origByNum.get(lp.num);
        return {
          num: lp.num,
          heading: lp.heading || orig?.heading,
          text: lp.text || orig?.text || "",
          highlights: orig?.highlights,
        };
      });
    }
    return initialJudgment.paragraphs;
  }, [
    language,
    showOriginalOrder,
    activeLocalized,
    initialJudgment.paragraphs,
  ]);

  const handleToggleListen = useCallback(() => {
    const textToSpeak =
      summaryMode === "legal"
        ? activeLocalized
          ? `${activeLocalized.overview || ""} ${
              activeLocalized.executiveSummary || ""
            } ${activeLocalized.operativeOrder || ""}`
          : `${initialJudgment.legalBrief.overview} ${initialJudgment.legalBrief.ratioDecidendi} ${initialJudgment.legalBrief.operativeOrder}`
        : activeLocalized
        ? `${activeLocalized.plainEnglishSummary} ${activeLocalized.whatThisMeans}`
        : `${initialJudgment.plainEnglish.summary} ${initialJudgment.plainEnglish.whatThisMeans}`;

    toggleSpeech(textToSpeak, language);
  }, [summaryMode, activeLocalized, initialJudgment, language, toggleSpeech]);

  const handleLanguageChange = useCallback(
    (nextLang) => {
      stopSpeech();
      setShowOriginalOrder(false);
      setLanguage(nextLang);
    },
    [stopSpeech, setLanguage]
  );

  const matchingParagraphNums = useMemo(() => {
    const q = docSearch.trim().toLowerCase();
    if (!q) return [];
    return readerParagraphs
      .filter(
        (p) =>
          p.text.toLowerCase().includes(q) ||
          (p.heading && p.heading.toLowerCase().includes(q))
      )
      .map((p) => p.num);
  }, [readerParagraphs, docSearch]);

  const jumpToParagraph = useCallback((num) => {
    const el = paraRefs.current[num];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setFlashedPara(num);
      window.setTimeout(() => setFlashedPara(null), 1200);
    }
  }, []);

  const stepSearchMatch = useCallback(
    (dir) => {
      if (matchingParagraphNums.length === 0) return;
      const nextIdx =
        (activeMatchParaIdx + dir + matchingParagraphNums.length) %
        matchingParagraphNums.length;
      setActiveMatchParaIdx(nextIdx);
      jumpToParagraph(matchingParagraphNums[nextIdx]);
    },
    [matchingParagraphNums, activeMatchParaIdx, jumpToParagraph]
  );

  const toggleCitationVerify = useCallback(
    (citationId) => {
      setCitationError("");
      if (!canVerifyCitations) {
        setCitationError(t.roleVerifyError);
        return;
      }

      const previous = Boolean(verifiedMap[citationId]);

      startVerifyTransition(async () => {
        addOptimisticToggle(citationId);
        const result = await toggleCitationVerificationAction({
          judgmentId: initialJudgment.id,
          citationId,
        });

        if (!result.ok || !result.judgment) {
          setCitationError(result.error || "Unable to update verification.");
          return;
        }

        setVerifiedMap(
          Object.fromEntries(
            result.judgment.citations.map((c) => [c.id, c.verified])
          )
        );
        fireStamp(
          !previous ? t.stamps.citVerified : t.stamps.statusUpdated
        );
      });
    },
    [
      canVerifyCitations,
      verifiedMap,
      addOptimisticToggle,
      initialJudgment.id,
      fireStamp,
      t.roleVerifyError,
      t.stamps.citVerified,
      t.stamps.statusUpdated,
    ]
  );

  const handleScheduleHearing = useCallback(
    (newHearing) => {
      setHearings((prev) => [newHearing, ...prev]);
      fireStamp(t.stamps.hearingAdded);
    },
    [fireStamp, t.stamps.hearingAdded]
  );

  const verifiedCount = useMemo(
    () => Object.values(optimisticVerifiedMap).filter(Boolean).length,
    [optimisticVerifiedMap]
  );

  return (
    <DashboardShell
      activeNav="vault"
      judgments={allJudgments}
      hearings={hearings}
      user={user}
      pageTitle={initialJudgment.caseNumber}
    >
      <CertifiedSealTransition
        caseNumber={initialJudgment.caseNumber}
        onComplete={handleSealComplete}
      />
      <JudicialStampOverlay
        label={stampLabel}
        stampKey={stampKey}
        onFinish={() => setStampLabel("")}
      />

      <div>
        {/* Case Breadcrumb & Metadata Header */}
        <div className="bg-[#F2B863]/95 backdrop-blur-md editorial-border-b px-4 sm:px-8 py-4">
          <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#06272B]/65">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1 hover:text-[#06272B] transition-colors"
                >
                  <ArrowLeft className="w-3 h-3" />
                  {t.overviewBack}
                </Link>
                <span>/</span>
                <span>{initialJudgment.division}</span>
                <span>/</span>
                <span className="text-[#E87A00] font-medium">
                  {initialJudgment.cnrNumber}
                </span>
              </div>
              <h2 className="font-display font-normal text-xl sm:text-2xl tracking-[-0.02em] text-[#06272B] leading-tight">
                {initialJudgment.title}
              </h2>
              <p className="text-xs text-[#06272B]/70">
                {initialJudgment.courtName} · {t.presidingOfficer}:{" "}
                <span className="text-[#06272B] font-medium">
                  {initialJudgment.presidingOfficer}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="font-mono text-[11px] px-3 py-1 bg-[#F7D294] editorial-border rounded-full text-[#06272B]/80">
                {initialJudgment.judgmentDate}
              </span>
              <span className="font-mono text-[11px] px-3 py-1 bg-[#06272B] text-[#F2B863] rounded-full">
                {initialJudgment.outcome}
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("hearings");
                  setDrawerOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E87A00] text-[#06272B] text-xs font-semibold hover:bg-[#06272B] hover:text-[#F2B863] transition-colors cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                {t.scheduleHearing}
              </button>
            </div>
          </div>
        </div>

        {/* Split-Pane Layout */}
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row lg:h-[calc(100vh-156px)]">
          {/* LEFT PANE (48%): Editorial Judgment Reader */}
          <section className="lg:w-[48%] lg:h-full flex flex-col bg-[#FAF7F0] text-[#06272B] lg:editorial-border-r">
            <div className="px-5 py-3 border-b border-[#06272B]/12 bg-[#FAF7F0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 text-[#06272B]/65 shrink-0" />
                <input
                  type="text"
                  value={docSearch}
                  onChange={(e) => {
                    setDocSearch(e.target.value);
                    setActiveMatchParaIdx(0);
                  }}
                  placeholder={t.searchPlaceholder}
                  className="w-full bg-transparent text-xs text-[#06272B] placeholder:text-[#06272B]/45 focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 shrink-0 font-mono text-[11px] text-[#06272B]/70">
                {language !== "en" && (
                  <button
                    type="button"
                    onClick={() => setShowOriginalOrder((v) => !v)}
                    className="px-2 py-0.5 rounded-full border border-[#06272B]/25 bg-[#F2B863]/35 hover:bg-[#06272B] hover:text-[#F2B863] text-[10px] transition-colors cursor-pointer"
                  >
                    {showOriginalOrder
                      ? t.localizedReaderBtn
                      : t.originalOrderBtn}
                  </button>
                )}
                {docSearch.trim() ? (
                  <>
                    <span>
                      {matchingParagraphNums.length > 0
                        ? `${activeMatchParaIdx + 1}/${matchingParagraphNums.length} ${t.paraMatchesSuffix}`
                        : t.zeroMatches}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepSearchMatch(-1)}
                      className="p-1 hover:text-[#06272B] cursor-pointer"
                      aria-label="Previous match"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSearchMatch(1)}
                      className="p-1 hover:text-[#06272B] cursor-pointer"
                      aria-label="Next match"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-[#E87A00]" />
                    {t.amberHint}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 space-y-6 bg-[#FAF7F0] text-[#06272B]">
              <div className="pb-4 editorial-border-b text-center space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#06272B]/60">
                  {t.inTheCourtOf} {initialJudgment.courtName.toUpperCase()}
                </p>
                <p className="font-display font-medium text-base text-[#06272B]">
                  {initialJudgment.petitioner} v. {initialJudgment.respondent}
                </p>
                {language !== "en" && isTranslating && !showOriginalOrder && (
                  <p className="font-mono text-[10px] text-[#E87A00]">
                    {t.translatingReaderNotice}
                  </p>
                )}
              </div>

              {readerParagraphs.map((para) => {
                const isFlashed = flashedPara === para.num;
                return (
                  <div
                    key={`${language}-${showOriginalOrder ? "orig" : "loc"}-${para.num}`}
                    ref={(el) => {
                      paraRefs.current[para.num] = el;
                    }}
                    className={`p-3 -mx-3 rounded-xl transition-colors duration-300 ${
                      isFlashed
                        ? "bg-[#E87A00]/15 border border-[#E87A00]/50"
                        : "border border-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xs text-[#06272B]/50 pt-1 select-none shrink-0 tabular-nums">
                        [{String(para.num).padStart(2, "0")}]
                      </span>
                      <div className="space-y-1.5">
                        {para.heading && (
                          <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#E87A00] font-medium">
                            {para.heading}
                          </h4>
                        )}
                        <p className="text-[14.5px] leading-[1.72] text-[#06272B]/90">
                          {renderParagraphText(
                            para.text,
                            language === "en" || showOriginalOrder
                              ? para.highlights
                              : undefined,
                            docSearch
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* RIGHT PANE (52%): Tabbed AI Intelligence Panel */}
          <section className="lg:w-[52%] lg:h-full flex flex-col bg-[#F2B863]">
            <div className="bg-[#F2B863]/95 backdrop-blur-md editorial-border-b px-4 sm:px-6 overflow-x-auto">
              <div className="flex items-center gap-6 min-w-max">
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.key;
                  const tabLabel = t.tabs[tab.key] || tab.label;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`relative py-3.5 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "text-[#06272B] font-semibold"
                          : "text-[#06272B]/60 hover:text-[#06272B] font-medium"
                      }`}
                    >
                      {tabLabel}
                      {tab.key === "citations" && (
                        <span className="ml-1.5 font-mono text-[10px] text-[#E87A00]">
                          {verifiedCount}/{initialJudgment.citations.length}
                        </span>
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="case-tab-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E87A00]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {activeTab === "summary" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <Sparkles className="w-4 h-4 text-[#E87A00]" />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#06272B]/65">
                        {t.aiJudicialBrief}
                      </span>
                      <LanguageSwitcher
                        layoutIdPrefix="case-lang"
                        value={language}
                        onChange={handleLanguageChange}
                        compact
                      />
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={handleToggleListen}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border cursor-pointer ${
                          isSpeaking
                            ? "bg-[#06272B] border-[#06272B] text-[#F2B863]"
                            : "bg-[#F7D294] border-[#06272B]/20 text-[#06272B] hover:bg-[#06272B] hover:text-[#F2B863]"
                        }`}
                      >
                        {isSpeaking ? (
                          <>
                            <AudioWaveform />
                            <span>{t.stopBtn}</span>
                            <Square className="w-3 h-3 fill-current" />
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-[#E87A00]" />
                            <span>{t.listenBtn}</span>
                          </>
                        )}
                      </button>

                      <div className="inline-flex p-0.5 bg-[#F7D294] editorial-border rounded-full">
                        <button
                          type="button"
                          onClick={() => setSummaryMode("legal")}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            summaryMode === "legal"
                              ? "bg-[#06272B] text-[#F2B863]"
                              : "text-[#06272B]/70 hover:text-[#06272B]"
                          }`}
                        >
                          {t.legalGrade}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSummaryMode("plain")}
                          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            summaryMode === "plain"
                              ? "bg-[#06272B] text-[#F2B863]"
                              : "text-[#06272B]/70 hover:text-[#06272B]"
                          }`}
                        >
                          {t.plainEnglish}
                        </button>
                      </div>
                    </div>
                  </div>

                  {isTranslating ? (
                    <div className="p-10 bg-[#F7D294] editorial-border rounded-2xl text-center space-y-2">
                      <p className="font-display font-medium text-base text-[#06272B]">
                        {t.translatingTo}{" "}
                        {language === "hi" ? "हिन्दी" : "Hinglish"}…
                      </p>
                      <p className="font-mono text-xs text-[#06272B]/60">
                        {t.translatingCache}
                      </p>
                    </div>
                  ) : (
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${language}-${summaryMode}`}
                        initial={{ opacity: 0, filter: "blur(6px)", y: 6 }}
                        animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                        exit={{ opacity: 0, filter: "blur(6px)", y: -6 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {summaryMode === "legal" ? (
                          <div className="space-y-4">
                            <div className="p-5 bg-[#F7D294] editorial-border rounded-2xl">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#06272B]/60 mb-2">
                                {t.overviewHeading}
                              </p>
                              <p className="text-sm leading-relaxed text-[#06272B]/90">
                                {activeLocalized?.overview ||
                                  activeLocalized?.plainEnglishSummary ||
                                  initialJudgment.legalBrief.overview}
                              </p>
                            </div>

                            <div className="p-5 bg-[#F7D294] editorial-border rounded-2xl border-l-2 border-l-[#E87A00]">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#E87A00] mb-2">
                                {t.ratioHeading}
                              </p>
                              <p className="font-display font-medium text-base leading-relaxed text-[#06272B]">
                                {activeLocalized?.executiveSummary ||
                                  initialJudgment.legalBrief.ratioDecidendi}
                              </p>
                            </div>

                            <div className="p-5 bg-[#F7D294] editorial-border rounded-2xl">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#06272B]/60 mb-3">
                                {t.issuesHeading}
                              </p>
                              <ul className="space-y-2.5">
                                {(
                                  activeLocalized?.issuesFramed ||
                                  initialJudgment.legalBrief.issuesFramed
                                ).map((issue, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-3 text-sm text-[#06272B]/90"
                                  >
                                    <span className="font-mono text-xs text-[#E87A00] pt-0.5 font-medium">
                                      {String(idx + 1).padStart(2, "0")}.
                                    </span>
                                    <span className="leading-relaxed">
                                      {issue}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="p-5 bg-[#06272B] text-[#F2B863] rounded-2xl">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#E87A00] mb-1.5">
                                {t.operativeHeading}
                              </p>
                              <p className="text-sm leading-relaxed text-[#F7D294]">
                                {activeLocalized?.operativeOrder ||
                                  initialJudgment.legalBrief.operativeOrder}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="p-5 bg-[#F7D294] editorial-border rounded-2xl">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#E87A00] mb-2">
                                {t.clientSummaryHeading}
                              </p>
                              <p className="font-display font-medium text-lg leading-relaxed text-[#06272B]">
                                {activeLocalized?.plainEnglishSummary ||
                                  initialJudgment.plainEnglish.summary}
                              </p>
                            </div>

                            <div className="p-5 bg-[#F7D294] editorial-border rounded-2xl">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#06272B]/60 mb-2">
                                {t.whyCourtHeading}
                              </p>
                              <p className="text-sm leading-relaxed text-[#06272B]/90">
                                {activeLocalized?.whatThisMeans ||
                                  initialJudgment.plainEnglish.whatThisMeans}
                              </p>
                            </div>

                            <div className="p-5 bg-[#F7D294] editorial-border rounded-2xl">
                              <p className="font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70 mb-3">
                                {t.nextStepsHeading}
                              </p>
                              <ul className="space-y-2.5">
                                {(
                                  activeLocalized?.nextSteps ||
                                  initialJudgment.plainEnglish.nextSteps
                                ).map((step, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-sm text-[#06272B]/90"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-[#E87A00] mt-0.5 shrink-0" />
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  )}
                </div>
              )}

              {activeTab === "legalPoints" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#06272B]/70">
                      {t.clickParaHint}
                    </p>
                    <LanguageSwitcher
                      layoutIdPrefix="lp-lang"
                      value={language}
                      onChange={handleLanguageChange}
                      compact
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`lp-${language}`}
                      initial={{ opacity: 0, filter: "blur(6px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(6px)" }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {initialJudgment.legalPoints.map((lp, idx) => {
                        const localizedPoint =
                          activeLocalized?.keyLegalPoints?.[idx];
                        return (
                          <div
                            key={lp.id}
                            className="p-5 bg-[#F7D294] editorial-border rounded-2xl space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 bg-[#06272B]/[0.07] text-[#06272B] border border-[#06272B]/15 rounded-full">
                                {lp.tag}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {lp.paragraphRefs.map((pNum) => (
                                  <button
                                    key={pNum}
                                    type="button"
                                    onClick={() => jumpToParagraph(pNum)}
                                    className="font-mono text-[11px] px-2.5 py-0.5 bg-[#F2B863] editorial-border rounded-full text-[#06272B] hover:bg-[#06272B] hover:text-[#F2B863] transition-colors cursor-pointer"
                                  >
                                    {t.paraWord} [{String(pNum).padStart(2, "0")}]
                                  </button>
                                ))}
                              </div>
                            </div>
                            <h4 className="font-display font-semibold text-base text-[#06272B]">
                              {idx + 1}. {localizedPoint?.title || lp.title}
                            </h4>
                            <p className="text-sm leading-relaxed text-[#06272B]/75">
                              {localizedPoint?.holding || lp.holding}
                            </p>
                          </div>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {activeTab === "citations" && (
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#06272B]/70">
                      {canVerifyCitations
                        ? t.officialClearanceHint
                        : t.lawyerReadOnlyHint}
                    </p>
                    <span className="font-mono text-xs font-semibold text-[#06272B]">
                      {verifiedCount}/{initialJudgment.citations.length}{" "}
                      {t.verifiedCountSuffix}
                    </span>
                  </div>

                  {citationError && (
                    <div className="p-3 bg-[#06272B] text-[#E87A00] border border-[#E87A00]/40 rounded-xl text-xs">
                      {citationError}
                    </div>
                  )}

                  {initialJudgment.citations.map((cit) => {
                    const isVerified =
                      optimisticVerifiedMap[cit.id] ?? cit.verified;
                    return (
                      <div
                        key={cit.id}
                        className="p-4 bg-[#F7D294] editorial-border rounded-2xl flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-[#E87A00] font-medium">
                              {cit.statuteOrCourt}
                            </span>
                            <button
                              type="button"
                              onClick={() => jumpToParagraph(cit.paragraphRef)}
                              className="font-mono text-[10px] text-[#06272B]/65 hover:text-[#06272B] underline cursor-pointer"
                            >
                              {t.citedAtPara} [
                              {String(cit.paragraphRef).padStart(2, "0")}]
                            </button>
                          </div>
                          <p className="font-display font-medium text-base text-[#06272B]">
                            {cit.cite}
                          </p>
                          <p className="text-xs text-[#06272B]/75 leading-relaxed">
                            {cit.proposition}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleCitationVerify(cit.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] transition-colors shrink-0 cursor-pointer ${
                            isVerified
                              ? "bg-[#06272B] text-[#F2B863] border border-[#06272B]"
                              : "bg-[#F2B863] editorial-border text-[#06272B] hover:bg-[#06272B] hover:text-[#F2B863]"
                          }`}
                        >
                          {!canVerifyCitations && (
                            <Lock className="w-3 h-3 opacity-70" />
                          )}
                          {isVerified ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#E87A00]" />
                              {t.verifiedBtn}
                            </>
                          ) : (
                            <>
                              <Circle className="w-3.5 h-3.5 text-[#06272B]/55" />
                              {t.verifyBtn}
                            </>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === "similar" && (
                <div className="space-y-4">
                  <p className="text-xs text-[#06272B]/70">{t.similarSub}</p>
                  {initialJudgment.similarJudgments.map((sim) => (
                    <div
                      key={sim.id}
                      className="p-5 bg-[#F7D294] editorial-border rounded-2xl flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#06272B]/60">
                          <span>{sim.court}</span>
                          <span>·</span>
                          <span>{sim.year}</span>
                        </div>
                        <h4 className="font-display font-semibold text-base text-[#06272B]">
                          {sim.caseTitle}
                        </h4>
                        <p className="font-mono text-xs text-[#E87A00] font-medium">
                          {sim.citation}
                        </p>
                        <p className="text-xs text-[#06272B]/75 pt-0.5">
                          <BookOpen className="w-3 h-3 inline mr-1.5 text-[#06272B]" />
                          {sim.overlapReason}
                        </p>
                      </div>

                      <MatchRing percent={sim.matchPercent} />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "hearings" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#06272B]/70">
                      {t.linkedToPrefix} {initialJudgment.caseNumber}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#E87A00] text-[#06272B] text-xs font-semibold hover:bg-[#06272B] hover:text-[#F2B863] transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      {t.scheduleHearing}
                    </button>
                  </div>

                  {hearings.length === 0 ? (
                    <div className="p-8 bg-[#F7D294] editorial-border rounded-2xl text-center space-y-2">
                      <p className="font-display font-medium text-base text-[#06272B]">
                        {t.noHearingsTitle}
                      </p>
                      <p className="text-xs text-[#06272B]/70">
                        {t.noHearingsHint}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {hearings.map((h) => {
                        const urgent = isWithin48Hours(h.scheduledAt);
                        const { dateLabel, timeLabel, countdownLabel } =
                          formatIndianDateTime(h.scheduledAt);
                        return (
                          <div
                            key={h.id}
                            className={`p-4 rounded-2xl space-y-1.5 ${
                              urgent
                                ? "bg-[#06272B] text-[#F2B863] border border-[#E87A00]/50"
                                : "bg-[#F7D294] editorial-border text-[#06272B]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                suppressHydrationWarning
                                className={`font-mono text-xs font-medium tabular-nums ${
                                  urgent ? "text-[#F7D294]" : "text-[#06272B]"
                                }`}
                              >
                                {dateLabel} · {timeLabel} IST
                                {countdownLabel ? ` (${countdownLabel})` : ""}
                              </span>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`font-mono text-[10px] px-2 py-0.5 rounded ${
                                    urgent
                                      ? "bg-[#F2B863]/15 text-[#F2B863] border border-[#F2B863]/20"
                                      : "bg-[#F2B863] editorial-border text-[#06272B]/75"
                                  }`}
                                >
                                  {h.stage}
                                </span>
                                {urgent && (
                                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#E87A00] text-[#06272B] font-semibold rounded">
                                    {t.urgent48hBadge}
                                  </span>
                                )}
                              </div>
                            </div>
                            <p
                              className={`text-sm font-medium ${
                                urgent ? "text-[#F2B863]" : "text-[#06272B]"
                              }`}
                            >
                              {h.purpose}
                            </p>
                            <p
                              className={`font-mono text-[11px] flex items-center gap-1.5 ${
                                urgent
                                  ? "text-[#F2B863]/75"
                                  : "text-[#06272B]/65"
                              }`}
                            >
                              <MapPin className="w-3 h-3 shrink-0" />
                              {h.courtName} ({h.courtRoom})
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        <ScheduleHearingDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          judgmentId={initialJudgment.id}
          caseNumber={initialJudgment.caseNumber}
          caseTitle={initialJudgment.title}
          defaultCourtName={initialJudgment.courtName}
          defaultOfficer={initialJudgment.presidingOfficer}
          onSchedule={handleScheduleHearing}
        />
      </div>
    </DashboardShell>
  );
}
