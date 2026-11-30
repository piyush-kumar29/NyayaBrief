"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, Upload, CheckCircle2 } from "lucide-react";
import { MOCK_JUDGMENTS } from "@/lib/mockData";
import { getUiCopy } from "@/lib/i18n";
import { useReadingLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

const BENCH_ROWS = [
  {
    divisionKey: "Commercial",
    name: "Commercial Courts",
    statute: "Sec 12A CCA · Order XXXVII · GSTR-2B",
    sampleId: "dlct01-004821-2025",
    tag: "CS (COMM)",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80",
  },
  {
    divisionKey: "Criminal",
    name: "Criminal & NI Act",
    statute: "Sec 138 NI Act · BNS · BNSS Sec 274",
    sampleId: "dlnd02-011904-2025",
    tag: "CC NI ACT",
    image:
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=400&q=80",
  },
  {
    divisionKey: "Civil",
    name: "Civil & Property",
    statute: "Specific Relief Act · Sec 54 TPA",
    sampleId: "kabl01-007312-2025",
    tag: "O.S. TITLE",
    image:
      "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    divisionKey: "MACT",
    name: "MACT Tribunals",
    statute: "Sec 166 MV Act · Pranay Sethi Matrix",
    sampleId: "mhpu01-009210-2025",
    tag: "MACP AWARD",
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=400&q=80",
  },
  {
    divisionKey: "Family",
    name: "Family Courts",
    statute: "Sec 24 HMA · Rajnesh v. Neha",
    sampleId: "dlsd03-003109-2025",
    tag: "HMA BENCH",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=400&q=80",
  },
];

const HERO_COURTOOM_IMAGE =
  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80";

const PORTAL_LIBRARY_IMAGE =
  "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?auto=format&fit=crop&w=1600&q=80";

function EditorialPhoto({ src, alt, sizes, priority = false, className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#06272B] via-[#0c3c42] to-[#E87A00]/45"
      />
      {!failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover sepia-[0.32] contrast-[1.08] brightness-[0.94] ${className}`}
        />
      )}
    </>
  );
}

function ScrollWord({ word, index, total, progress }) {
  const start = index / total;
  const end = Math.min(1, (index + 1.5) / total);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

function WorkflowStepBlock({ step, stepLabel, index, isActive, onEnter }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-38% 0px -38% 0px" });

  useEffect(() => {
    if (inView) {
      onEnter(index);
    }
  }, [inView, index, onEnter]);

  return (
    <div
      ref={ref}
      onClick={() => onEnter(index)}
      className={`cursor-pointer py-16 lg:py-24 editorial-border-b transition-opacity duration-300 ${
        isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00] font-medium">
          {stepLabel} {step.num}
        </span>
        <span className="font-mono text-[11px] text-[#06272B]/70">
          {step.meta}
        </span>
      </div>
      <h3 className="font-light text-3xl sm:text-5xl tracking-tight text-[#06272B]">
        {step.title}
      </h3>
      <p className="text-sm font-medium text-[#06272B]/80 mt-2.5">
        {step.subtitle}
      </p>
      <p className="text-base leading-relaxed text-[#06272B]/75 mt-4 max-w-xl font-light">
        {step.body}
      </p>
    </div>
  );
}

export function LandingPage() {
  const heroRef = useRef(null);
  const missionRef = useRef(null);
  const portalRef = useRef(null);
  const workflowRef = useRef(null);
  const fileInputRef = useRef(/** @type {HTMLInputElement | null} */ (null));

  const { language } = useReadingLanguage();
  const t = getUiCopy(language).landing;
  const [selectedJudgment, setSelectedJudgment] = useState(MOCK_JUDGMENTS[0]);
  const [uploadedName, setUploadedName] = useState("");
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stepBlock1Y = useTransform(heroProgress, [0, 1], [0, -42]);
  const stepBlock2Y = useTransform(heroProgress, [0, 1], [0, -76]);
  const archParallaxY = useTransform(heroProgress, [0, 1], [0, -32]);
  const heroTealWidth = useTransform(
    heroProgress,
    [0.06, 0.85],
    ["38%", "100%"]
  );
  const heroTitleClip = useTransform(
    heroProgress,
    [0.06, 0.85],
    ["inset(0 62% 0 0)", "inset(0 0% 0 0)"]
  );
  const heroRightOpacity = useTransform(heroProgress, [0.12, 0.55], [1, 0]);
  const heroRightY = useTransform(heroProgress, [0.12, 0.55], [0, -24]);

  const { scrollYProgress: missionProgress } = useScroll({
    target: missionRef,
    offset: ["start 75%", "center 35%"],
  });
  const missionWords = t.missionText.split(" ");

  const { scrollYProgress: portalProgress } = useScroll({
    target: portalRef,
    offset: ["start start", "end end"],
  });
  const portalClip = useTransform(
    portalProgress,
    [0, 0.85],
    ["circle(14% at 50% 50%)", "circle(100% at 50% 50%)"]
  );
  const portalRingScale = useTransform(portalProgress, [0, 0.85], [1, 5.2]);
  const portalRingOpacity = useTransform(
    portalProgress,
    [0, 0.72, 0.92],
    [0.85, 0.45, 0]
  );
  const portalCalloutOpacity = useTransform(portalProgress, [0.45, 0.78], [0, 1]);
  const portalCalloutY = useTransform(portalProgress, [0.45, 0.78], [20, 0]);

  const { scrollYProgress: workflowProgress } = useScroll({
    target: workflowRef,
    offset: ["start 40%", "end 70%"],
  });
  const dotTopPercent = useTransform(workflowProgress, [0, 1], ["12%", "86%"]);

  const handleSampleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) {
      setUploadedName(f.name);
      setSelectedJudgment(MOCK_JUDGMENTS[1]);
    }
  };

  const localizedRatio =
    language === "en"
      ? selectedJudgment.legalBrief.ratioDecidendi
      : selectedJudgment.translations?.[language]?.executiveSummary ||
        selectedJudgment.legalBrief.ratioDecidendi;

  return (
    <div className="min-h-screen bg-[#F2B863] text-[#06272B] overflow-x-clip">
      {/* 1. CLEAN FULL-WIDTH STICKY TOP BAR */}
      <header className="sticky top-0 z-50 w-full bg-[#F2B863]/90 backdrop-blur-md border-b border-[#06272B]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-7 h-7 rounded-full bg-[#06272B] text-[#F2B863] flex items-center justify-center font-mono text-xs font-medium">
              N
            </span>
            <span className="font-light text-lg tracking-tight text-[#06272B]">
              NyayaBrief
            </span>
          </Link>

          <nav className="flex items-center gap-3 sm:gap-7 text-xs font-medium text-[#06272B]">
            <a
              href="#benches"
              className="hidden md:inline hover:opacity-65 transition-opacity"
            >
              {t.navCapabilities}
            </a>
            <a
              href="#workflow"
              className="hidden md:inline hover:opacity-65 transition-opacity"
            >
              {t.navWorkflow}
            </a>
            <div>
              <LanguageSwitcher
                layoutIdPrefix="top-lang"
                variant="light"
                compact
              />
            </div>
            <Link
              href="/login"
              className="hover:opacity-65 transition-opacity shrink-0"
            >
              {t.navSignIn}
            </Link>
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E87A00] text-[#06272B] text-xs font-semibold hover:bg-[#d56f00] transition-colors shrink-0"
            >
              {t.navOpenWorkspace}
            </Link>
          </nav>
        </div>
      </header>

      {/* 2. SPLIT-TONE ARCHITECTURAL HERO (38% Teal / 62% Ochre) */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-between overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col lg:flex-row"
        >
          <motion.div style={{ width: heroTealWidth }} className="h-[34%] lg:h-full bg-[#06272B] hidden lg:block" />
          <div className="h-[34%] lg:hidden bg-[#06272B]" />
          <div className="flex-1 bg-[#F2B863]" />
        </div>

        <div className="relative z-10 pt-8 sm:pt-12 px-4 sm:px-8 select-none">
          <div className="relative">
            <h1 className="font-extralight text-[13vw] lg:text-[11vw] leading-[0.88] tracking-tight text-[#06272B] uppercase whitespace-nowrap">
              NYAYA BRIEF
            </h1>
            <motion.div
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 pointer-events-none"
              style={{ clipPath: heroTitleClip }}
            >
              <span className="block font-extralight text-[11vw] leading-[0.88] tracking-tight text-[#F2B863] uppercase whitespace-nowrap">
                NYAYA BRIEF
              </span>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-10 py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            style={{ y: archParallaxY }}
            className="lg:col-span-7 relative flex items-center justify-center lg:justify-start lg:pl-[14%]"
          >
            <div
              aria-hidden="true"
              className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#E87A00] -left-2 sm:left-6 -top-6"
            />

            <div className="relative z-10 w-full max-w-md rounded-t-[180px] rounded-b-sm overflow-hidden border border-[#06272B]/25 shadow-[0_24px_60px_rgba(6,39,43,0.18)]">
              <div className="absolute inset-0 z-0">
                <EditorialPhoto
                  src={HERO_COURTOOM_IMAGE}
                  alt="Indian District Courtroom Chamber"
                  sizes="(max-width: 768px) 100vw, 448px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F7D294] via-[#F7D294]/90 to-[#F7D294]/50" />
              </div>
              <div className="relative z-10 p-7 sm:p-9 pt-20 text-[#06272B]">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,application/pdf,text/plain"
                  onChange={handleSampleFile}
                  className="hidden"
                />
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#06272B]/75 pb-3 editorial-border-b">
                  <span>{selectedJudgment.caseNumber}</span>
                  <span>{selectedJudgment.division}</span>
                </div>

                <h2 className="font-light text-2xl leading-snug mt-4">
                  {selectedJudgment.title}
                </h2>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${selectedJudgment.id}-${language}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="text-xs leading-relaxed text-[#06272B]/85 mt-3 line-clamp-4"
                  >
                    {localizedRatio}
                  </motion.p>
                </AnimatePresence>

                <div className="mt-5 pt-4 editorial-border-t flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#06272B] hover:text-[#E87A00] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadedName || t.heroLoadPdf}</span>
                  </button>
                  <Link
                    href={`/dashboard/judgments/${selectedJudgment.id}`}
                    className="font-mono text-[11px] underline underline-offset-4 hover:opacity-70"
                  >
                    {t.heroReadDossier}
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ opacity: heroRightOpacity, y: heroRightY }}
            className="lg:col-span-5 lg:pl-6 space-y-6"
          >
            <p className="text-lg sm:text-xl font-light leading-relaxed text-[#06272B]">
              {t.heroTagline}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#06272B] text-[#F2B863] text-sm font-medium hover:bg-[#09383e] transition-colors"
              >
                {t.navOpenWorkspace}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#workflow"
                className="text-sm font-medium text-[#06272B] underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                {t.navWorkflow}
              </a>
            </div>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex items-end justify-end max-w-[1440px] mx-auto w-full px-10 -mb-px relative z-10"
        >
          <motion.div
            style={{ y: stepBlock1Y }}
            className="w-28 h-10 bg-[#06272B]/12 border-t border-l border-[#06272B]/20"
          />
          <motion.div
            style={{ y: stepBlock2Y }}
            className="w-36 h-16 bg-[#E87A00]/85"
          />
        </div>

        <div className="relative z-10 border-t border-[#06272B]/20 bg-[#F2B863]/95 backdrop-blur-sm">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#06272B]/18">
            {t.heroPillars.map((col) => (
              <div key={col.title} className="py-5 sm:px-6 first:sm:pl-0">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#E87A00] font-semibold">
                  {col.title}
                </p>
                <p className="text-sm font-light text-[#06272B] mt-1">
                  {col.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SCROLL-LIT MISSION STATEMENT & 01 / 02 / 03 */}
      <section
        ref={missionRef}
        className="bg-[#06272B] text-[#F2B863] py-28 sm:py-36 px-5 sm:px-10"
      >
        <div className="max-w-[1440px] mx-auto space-y-24">
          <p className="font-extralight text-4xl md:text-6xl leading-[1.15] tracking-tight max-w-5xl">
            {missionWords.map((word, idx) => (
              <ScrollWord
                key={`${language}-${idx}-${word}`}
                word={word}
                index={idx}
                total={missionWords.length}
                progress={missionProgress}
              />
            ))}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {t.missionCards.map((item) => (
              <div
                key={item.num}
                className="pt-8 border-t border-[#F2B863]/20 space-y-3"
              >
                <span className="block font-extralight text-6xl sm:text-7xl tracking-tight text-[#F2B863]">
                  {item.num}
                </span>
                <h3 className="text-xl font-light text-[#F7D294]">
                  {item.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-[#F2B863]/75 max-w-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH COLOR-FLIP HOVER ROWS */}
      <section id="benches" className="bg-[#F2B863] text-[#06272B] py-28 sm:py-36">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 mb-14">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00]">
            {t.benchesEyebrow}
          </span>
          <h2 className="font-extralight text-5xl md:text-7xl tracking-tight text-[#06272B] mt-3 max-w-4xl">
            {t.benchesHeading}
          </h2>
        </div>

        <div className="border-t border-[#06272B]/20">
          {BENCH_ROWS.map((row) => {
            const benchTitle = t.benchNames[row.divisionKey] || row.name;
            return (
              <Link
                key={row.divisionKey}
                href={`/dashboard/judgments/${row.sampleId}`}
                className="group block w-full border-b border-[#06272B]/20 bg-[#F2B863] text-[#06272B] hover:bg-[#06272B] hover:text-[#F2B863] transition-colors duration-300"
              >
                <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-8 sm:py-10 flex items-center justify-between gap-6">
                  <div className="transition-transform duration-300 group-hover:translate-x-2">
                    <h3 className="font-extralight text-3xl sm:text-5xl tracking-tight">
                      {benchTitle}
                    </h3>
                    <p className="font-mono text-xs opacity-70 mt-2">
                      {row.statute}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden sm:block w-14 h-14 rounded-full overflow-hidden border border-[#06272B]/25 group-hover:border-[#F2B863]/75 opacity-85 group-hover:opacity-100 scale-95 group-hover:scale-105 transition-all duration-300 shrink-0 relative">
                      <EditorialPhoto
                        src={row.image}
                        alt={benchTitle}
                        sizes="56px"
                      />
                    </div>
                    <span className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full border border-current font-mono text-xs transition-transform duration-300 group-hover:scale-105">
                      {row.tag}
                    </span>
                    <span className="w-12 h-12 rounded-full bg-[#E87A00] text-[#06272B] flex items-center justify-center scale-90 group-hover:scale-110 transition-transform duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. SCROLL-EXPANDING CIRCULAR PORTAL REVEAL */}
      <section ref={portalRef} className="relative h-[220vh] bg-[#06272B]">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          <motion.div
            style={{ clipPath: portalClip }}
            className="absolute inset-0 bg-[#06272B]"
          >
            <EditorialPhoto
              src={PORTAL_LIBRARY_IMAGE}
              alt="Law library and judicial archives"
              sizes="100vw"
            />

            <div
              className="absolute inset-0 bg-gradient-to-br from-[#06272B]/90 via-[#06272B]/70 to-[#06272B]/75"
            />

            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-20"
              viewBox="0 0 1200 800"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
            >
              <circle
                cx="600"
                cy="400"
                r="260"
                stroke="#F2B863"
                strokeWidth="1.2"
              />
              <circle
                cx="600"
                cy="400"
                r="380"
                stroke="#F2B863"
                strokeWidth="0.9"
                strokeDasharray="6 6"
              />
              {[180, 340, 500, 700, 860, 1020].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="0"
                  x2={x}
                  y2="800"
                  stroke="#F2B863"
                  strokeWidth="0.8"
                />
              ))}
              <path
                d="M420 800 V340 A180 180 0 0 1 780 340 V800"
                stroke="#F2B863"
                strokeWidth="1.5"
              />
            </svg>
          </motion.div>

          {/* Thin #F2B863 orbital ring synced with portal expansion */}
          <motion.div
            aria-hidden="true"
            style={{ scale: portalRingScale, opacity: portalRingOpacity }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[34vmin] h-[34vmin] rounded-full border border-[#F2B863]/80 shadow-[0_0_24px_rgba(242,184,99,0.2)] z-[5]"
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E87A00]" />
          </motion.div>

          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00]">
                {t.portalEyebrow}
              </span>
              <h2 className="font-extralight text-4xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#F2B863] mt-4">
                {t.portalHeading}
              </h2>
            </div>

            <motion.div
              style={{ opacity: portalCalloutOpacity, y: portalCalloutY }}
              className="lg:col-span-5 space-y-4"
            >
              {t.portalCallouts.map((callout) => (
                <div
                  key={callout.code}
                  className="p-5 border border-[#F2B863]/25 bg-[#06272B]/80 backdrop-blur-md flex items-start gap-4"
                >
                  <span className="font-mono text-xs text-[#E87A00] font-semibold pt-0.5 shrink-0">
                    {callout.code}
                  </span>
                  <p className="text-sm font-light text-[#F7D294]">
                    {callout.text}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. STICKY SPLIT-SCREEN STEP 01 -> 04 WORKFLOW */}
      <section
        id="workflow"
        ref={workflowRef}
        className="relative flex flex-col lg:flex-row"
      >
        <div className="lg:w-[35%] bg-[#06272B] text-[#F2B863] lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] p-8 sm:p-12 flex flex-col justify-between relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 bottom-0 right-0 w-px bg-[#F2B863]/20"
          >
            <motion.span
              style={{ top: dotTopPercent }}
              className="absolute -right-[6px] w-3 h-3 rounded-full bg-[#E87A00] shadow-[0_0_16px_rgba(232,122,0,0.9)]"
            />
          </div>

          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00]">
              {t.workflowEyebrow}
            </span>
            <p className="text-sm font-light text-[#F2B863]/75 mt-3 max-w-xs">
              {t.workflowSub}
            </p>
          </div>

          <div className="my-12 lg:my-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${language}-${activeStepIdx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <span className="font-mono text-xs uppercase tracking-widest text-[#F7D294]/60 block mb-2">
                  {t.workflowActiveStage}
                </span>
                <span className="font-extralight text-7xl sm:text-8xl tracking-tight text-[#F2B863]">
                  {t.workflowStepLabel} {t.workflowSteps[activeStepIdx].num}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#F2B863]/70">
            <CheckCircle2 className="w-4 h-4 text-[#E87A00]" />
            <span>{t.workflowReady}</span>
          </div>
        </div>

        <div className="lg:w-[65%] bg-[#F2B863] text-[#06272B] px-6 sm:px-14 lg:px-20 py-10">
          {t.workflowSteps.map((step, idx) => (
            <WorkflowStepBlock
              key={step.num}
              step={step}
              stepLabel={t.workflowStepLabel}
              index={idx}
              isActive={activeStepIdx === idx}
              onEnter={setActiveStepIdx}
            />
          ))}
        </div>
      </section>

      {/* CLEAN FINAL CTA FOOTER */}
      <footer className="bg-[#06272B] text-[#F2B863] py-24 px-5 sm:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10 pb-16 border-b border-[#F2B863]/20">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E87A00]">
              {t.footerEyebrow}
            </span>
            <h2 className="font-extralight text-4xl sm:text-6xl tracking-tight text-[#F2B863] mt-3 max-w-2xl">
              {t.footerHeading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E87A00] text-[#06272B] text-sm font-semibold hover:bg-[#d56f00] transition-colors"
            >
              {t.footerOpenWorkspace}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F2B863]/35 text-[#F2B863] text-sm font-light hover:bg-[#F2B863]/10 transition-colors"
            >
              {t.footerSignIn}
            </Link>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#F2B863]/65">
          <span>{t.footerTagline}</span>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-[#F2B863]">
              /login
            </Link>
            <Link href="/dashboard" className="hover:text-[#F2B863]">
              /dashboard
            </Link>
            <Link
              href="/dashboard/judgments/dlct01-004821-2025"
              className="hover:text-[#F2B863]"
            >
              /sample-case
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
