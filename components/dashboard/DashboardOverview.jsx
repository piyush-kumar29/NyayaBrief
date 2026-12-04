"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  ArrowUpRight,
  Calendar,
  MapPin,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { formatIndianDateTime, isWithin48Hours } from "@/lib/mockData";
import { getUiCopy } from "@/lib/i18n";
import { useReadingLanguage } from "@/context/LanguageContext";
import { DashboardShell } from "./DashboardShell";

const DIVISIONS = [
  "All",
  "Commercial",
  "Criminal",
  "Civil",
  "Family",
  "MACT",
];

const STATUSES = [
  "All",
  "Citations Verified",
  "Summarized",
  "Needs Review",
];

function getInitialNav(tabParam) {
  if (
    tabParam === "vault" ||
    tabParam === "precedents" ||
    tabParam === "docket"
  ) {
    return tabParam;
  }
  return "overview";
}

export function DashboardOverview({
  initialJudgments,
  initialHearings,
  user,
  adminUsers,
}) {
  const { language } = useReadingLanguage();
  const t = getUiCopy(language).dashboard;
  const searchParams = useSearchParams();
  const [activeNav, setActiveNav] = useState(() =>
    getInitialNav(searchParams.get("tab"))
  );
  const [judgments, setJudgments] = useState(initialJudgments);
  const [hearings] = useState(initialHearings);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [divisionFilter, setDivisionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [tableQuery, setTableQuery] = useState("");
  const [precedentQuery, setPrecedentQuery] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  const handleAddJudgment = useCallback((newJ) => {
    setJudgments((prev) => [newJ, ...prev.filter((j) => j.id !== newJ.id)]);
  }, []);

  const filteredJudgments = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    return judgments.filter((j) => {
      if (divisionFilter !== "All" && j.division !== divisionFilter) {
        return false;
      }
      if (statusFilter !== "All" && j.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        j.title.toLowerCase().includes(q) ||
        j.caseNumber.toLowerCase().includes(q) ||
        j.cnrNumber.toLowerCase().includes(q) ||
        j.district.toLowerCase().includes(q)
      );
    });
  }, [judgments, divisionFilter, statusFilter, tableQuery]);

  const upcomingHearings = useMemo(() => {
    return hearings
      .filter((h) => {
        const tMs = new Date(h.scheduledAt).getTime();
        return Number.isFinite(tMs) && tMs >= nowMs;
      })
      .sort(
        (a, b) =>
          new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
      );
  }, [hearings, nowMs]);

  const urgentHearingsCount = useMemo(
    () =>
      upcomingHearings.filter((h) => isWithin48Hours(h.scheduledAt, nowMs))
        .length,
    [upcomingHearings, nowMs]
  );

  const citationStats = useMemo(() => {
    let total = 0;
    let verified = 0;
    for (const j of judgments) {
      total += j.citations.length;
      verified += j.citations.filter((c) => c.verified).length;
    }
    return { total, verified };
  }, [judgments]);

  const avgMinsSaved = useMemo(() => {
    if (judgments.length === 0) return 0;
    const sum = judgments.reduce((acc, j) => acc + j.readTimeSavedMins, 0);
    return Math.round(sum / judgments.length);
  }, [judgments]);

  const allCitations = useMemo(() => {
    const q = precedentQuery.trim().toLowerCase();
    return judgments.flatMap((j) =>
      j.citations
        .filter(
          (c) =>
            !q ||
            c.cite.toLowerCase().includes(q) ||
            c.proposition.toLowerCase().includes(q) ||
            c.statuteOrCourt.toLowerCase().includes(q) ||
            j.caseNumber.toLowerCase().includes(q)
        )
        .map((c) => ({ ...c, judgment: j }))
    );
  }, [judgments, precedentQuery]);

  const pageTitleMap = {
    overview: t.pageTitles.overview,
    vault: t.pageTitles.vault,
    upload: t.pageTitles.upload,
    precedents: t.pageTitles.precedents,
    docket: t.pageTitles.docket,
  };

  return (
    <DashboardShell
      activeNav={activeNav}
      onSelectNav={setActiveNav}
      judgments={judgments}
      hearings={hearings}
      user={user}
      onAddJudgment={handleAddJudgment}
      pageTitle={pageTitleMap[activeNav]}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNav}
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              transitionEnd: { transform: "none" },
            }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {activeNav === "overview" && (
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-[#F7D294] editorial-border rounded-sm p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#06272B]/70">
                      {t.kpiIndexed}
                    </span>
                    <FileText className="w-4 h-4 text-[#06272B]" />
                  </div>
                  <p className="font-extralight text-4xl text-[#06272B] mt-3 tabular-nums">
                    {judgments.length}
                  </p>
                  <p className="font-mono text-[11px] text-[#06272B]/65 mt-1.5">
                    {t.kpiIndexedSub}
                  </p>
                </div>

                <div className="bg-[#F7D294] editorial-border rounded-sm p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#06272B]/70">
                      {t.kpiTimeSaved}
                    </span>
                    <Clock className="w-4 h-4 text-[#E87A00]" />
                  </div>
                  <p className="font-extralight text-4xl text-[#06272B] mt-3 tabular-nums">
                    {avgMinsSaved} {t.kpiTimeSavedUnit}
                  </p>
                  <p className="font-mono text-[11px] text-[#06272B]/65 mt-1.5">
                    {t.kpiTimeSavedSub}
                  </p>
                </div>

                <div className="bg-[#F7D294] editorial-border rounded-sm p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#06272B]/70">
                      {t.kpiCitations}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#06272B]" />
                  </div>
                  <p className="font-extralight text-4xl text-[#06272B] mt-3 tabular-nums">
                    {citationStats.verified}/{citationStats.total}
                  </p>
                  <p className="font-mono text-[11px] text-[#06272B]/65 mt-1.5">
                    {t.kpiCitationsSub}
                  </p>
                </div>

                <div className="bg-[#06272B] text-[#F2B863] rounded-sm p-5 border border-[#06272B]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#E87A00]">
                      {t.kpiHearings48h}
                    </span>
                    <AlertTriangle className="w-4 h-4 text-[#E87A00]" />
                  </div>
                  <p className="font-extralight text-4xl text-[#F2B863] mt-3 tabular-nums">
                    {urgentHearingsCount}
                  </p>
                  <p className="font-mono text-[11px] text-[#F7D294]/75 mt-1.5">
                    {t.kpiHearings48hSub}
                  </p>
                </div>
              </section>
            )}

            {activeNav === "overview" &&
              user?.role === "Admin" &&
              adminUsers && (
                <section className="bg-[#F7D294] editorial-border rounded-sm p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 editorial-border-b">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#E87A00]" />
                      <h2 className="font-light text-xl text-[#06272B]">
                        {t.adminDirectoryTitle}
                      </h2>
                    </div>
                    <span className="font-mono text-[11px] text-[#06272B]/70">
                      {adminUsers.length} {t.adminRegisteredCount}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                    {adminUsers.map((u) => (
                      <div
                        key={u.id}
                        className="p-3.5 bg-[#F2B863] editorial-border rounded-sm space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#06272B] truncate">
                            {u.name}
                          </span>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#06272B] text-[#F2B863] shrink-0">
                            {u.role}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-[#06272B]/75 truncate">
                          {u.email}
                        </p>
                        <p className="text-[11px] text-[#06272B]/65 truncate">
                          {u.courtBench}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {(activeNav === "overview" || activeNav === "vault") && (
              <div
                className={`grid grid-cols-1 gap-6 items-start ${
                  activeNav === "overview" ? "xl:grid-cols-12" : ""
                }`}
              >
                <section
                  className={`bg-[#F7D294] editorial-border rounded-sm overflow-hidden ${
                    activeNav === "overview" ? "xl:col-span-8" : ""
                  }`}
                >
                  <div className="p-5 editorial-border-b space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h2 className="font-light text-2xl text-[#06272B]">
                          {activeNav === "vault"
                            ? t.completeVault
                            : t.recentJudgments}
                        </h2>
                        <p className="text-xs text-[#06272B]/70 mt-0.5">
                          {t.selectCaseHint}
                        </p>
                      </div>
                      <div className="relative w-full sm:w-64">
                        <Search className="w-3.5 h-3.5 text-[#06272B]/65 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={tableQuery}
                          onChange={(e) => setTableQuery(e.target.value)}
                          placeholder={t.filterCasePlaceholder}
                          className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#F2B863] editorial-border rounded-sm text-[#06272B] placeholder:text-[#06272B]/50 focus:outline-none focus:border-[#06272B]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {DIVISIONS.map((div) => {
                          const active = divisionFilter === div;
                          return (
                            <button
                              key={div}
                              type="button"
                              onClick={() => setDivisionFilter(div)}
                              className={`font-mono text-[11px] px-3 py-1 rounded-full transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#06272B] text-[#F2B863]"
                                  : "bg-[#F2B863] editorial-border text-[#06272B]/80 hover:text-[#06272B]"
                              }`}
                            >
                              {t.divisions[div] || div}
                            </button>
                          );
                        })}
                      </div>

                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="font-mono text-[11px] px-2.5 py-1 bg-[#F2B863] editorial-border rounded-sm text-[#06272B] focus:outline-none"
                      >
                        {STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {t.statusPrefix}: {t.statuses[st] || st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="editorial-border-b bg-[#F2B863]/70 font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70">
                          <th className="py-3 px-5 font-medium">{t.colCase}</th>
                          <th className="py-3 px-4 font-medium">
                            {t.colDivision}
                          </th>
                          <th className="py-3 px-4 font-medium">{t.colDate}</th>
                          <th className="py-3 px-4 font-medium whitespace-nowrap min-w-[155px]">
                            {t.colStatus}
                          </th>
                          <th className="py-3 px-5 font-medium text-right">
                            {t.colReader}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#06272B]/12">
                        {filteredJudgments.length === 0 ? (
                          <tr>
                            <td
                              colSpan={5}
                              className="py-10 text-center text-sm text-[#06272B]/70"
                            >
                              {t.noMatchFilter}
                            </td>
                          </tr>
                        ) : (
                          filteredJudgments.map((j) => {
                            const localizedSummary =
                              language !== "en"
                                ? j.translations?.[language]?.plainEnglishSummary
                                : "";
                            return (
                              <tr
                                key={j.id}
                                className="hover:bg-[#F2B863]/65 transition-colors group"
                              >
                                <td className="py-4 px-5 max-w-md">
                                  <Link
                                    href={`/dashboard/judgments/${j.id}`}
                                    className="block"
                                  >
                                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#06272B]/70">
                                      <span className="text-[#06272B] font-semibold">
                                        {j.caseNumber}
                                      </span>
                                      <span>·</span>
                                      <span>{j.cnrNumber}</span>
                                    </div>
                                    <p className="font-medium text-sm text-[#06272B] group-hover:text-[#E87A00] transition-colors mt-1 leading-snug">
                                      {j.title}
                                    </p>
                                    {localizedSummary ? (
                                      <p className="text-xs text-[#06272B]/80 mt-1 line-clamp-2">
                                        {localizedSummary}
                                      </p>
                                    ) : (
                                      <p className="text-xs text-[#06272B]/70 mt-0.5 truncate">
                                        {j.courtName} ({j.district})
                                      </p>
                                    )}
                                  </Link>
                                </td>
                                <td className="py-4 px-4 align-top">
                                  <span className="inline-block font-mono text-[11px] px-2.5 py-0.5 bg-[#F2B863] editorial-border rounded-sm text-[#06272B]">
                                    {t.divisions[j.division] || j.division}
                                  </span>
                                </td>
                                <td className="py-4 px-4 align-top font-mono text-xs text-[#06272B]/75 whitespace-nowrap tabular-nums">
                                  {j.judgmentDate}
                                  <div className="text-[10px] mt-0.5">
                                    {j.pageCount} {t.ppUnit}
                                  </div>
                                </td>
                                <td className="py-4 px-4 align-top whitespace-nowrap min-w-[155px]">
                                  <span
                                    className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                                      j.status === "Citations Verified"
                                        ? "bg-[#06272B] text-[#F2B863]"
                                        : j.status === "Needs Review"
                                        ? "bg-[#E87A00] text-[#06272B] font-semibold"
                                        : "bg-[#F2B863] editorial-border text-[#06272B]"
                                    }`}
                                  >
                                    {t.statuses[j.status] || j.status}
                                  </span>
                                </td>
                                <td className="py-4 px-5 align-top text-right">
                                  <Link
                                    href={`/dashboard/judgments/${j.id}`}
                                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#06272B] font-medium hover:text-[#E87A00]"
                                  >
                                    {t.openLink}
                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                  </Link>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>

                {activeNav === "overview" && (
                  <section className="xl:col-span-4 bg-[#F7D294] editorial-border rounded-sm overflow-hidden">
                    <div className="p-5 editorial-border-b flex items-center justify-between">
                      <div>
                        <h2 className="font-light text-2xl text-[#06272B]">
                          {t.upcomingHearings}
                        </h2>
                        <p className="text-xs text-[#06272B]/70 mt-0.5">
                          {t.upcomingHearingsSub}
                        </p>
                      </div>
                      <Calendar className="w-4 h-4 text-[#E87A00]" />
                    </div>

                    <div className="p-5 space-y-4">
                      {upcomingHearings.map((hearing, index) => {
                        const urgent = isWithin48Hours(hearing.scheduledAt, nowMs);
                        const { dateLabel, timeLabel, countdownLabel } =
                          formatIndianDateTime(hearing.scheduledAt, nowMs);
                        return (
                          <div key={hearing.id} className="relative pl-6">
                            {index !== upcomingHearings.length - 1 && (
                              <span className="absolute left-[7px] top-4 bottom-[-16px] w-px bg-[#06272B]/20" />
                            )}
                            <span
                              className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 ${
                                urgent
                                  ? "bg-[#E87A00] border-[#06272B]"
                                  : "bg-[#F7D294] border-[#06272B]"
                              }`}
                            />

                            <Link
                              href={`/dashboard/judgments/${hearing.judgmentId}`}
                              className={`block p-3.5 rounded-sm transition-colors ${
                                urgent
                                  ? "bg-[#06272B] text-[#F2B863] hover:bg-[#083338]"
                                  : "bg-[#F2B863] editorial-border text-[#06272B] hover:border-[#06272B]"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  suppressHydrationWarning
                                  className={`font-mono text-[11px] font-medium tabular-nums ${
                                    urgent
                                      ? "text-[#F7D294]"
                                      : "text-[#06272B]/75"
                                  }`}
                                >
                                  {dateLabel} · {timeLabel} IST
                                  {countdownLabel ? ` (${countdownLabel})` : ""}
                                </span>
                                {urgent && (
                                  <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 bg-[#E87A00] text-[#06272B] font-semibold rounded-full">
                                    {t.urgent48hBadge}
                                  </span>
                                )}
                              </div>

                              <p className="font-mono text-xs font-semibold mt-1.5">
                                {hearing.caseNumber}
                              </p>
                              <p
                                className={`text-xs mt-0.5 ${
                                  urgent
                                    ? "text-[#F2B863]/85"
                                    : "text-[#06272B]/85"
                                }`}
                              >
                                {hearing.purpose}
                              </p>
                              <p
                                className={`font-mono text-[10px] mt-1.5 flex items-center gap-1 ${
                                  urgent
                                    ? "text-[#F2B863]/65"
                                    : "text-[#06272B]/65"
                                }`}
                              >
                                <MapPin className="w-3 h-3 shrink-0" />
                                <span className="truncate">
                                  {hearing.courtName} ({hearing.courtRoom})
                                </span>
                              </p>
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}
              </div>
            )}

            {activeNav === "precedents" && (
              <section className="bg-[#F7D294] editorial-border rounded-sm p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 editorial-border-b">
                  <div>
                    <h2 className="font-light text-2xl text-[#06272B]">
                      {t.precedentIndexTitle}
                    </h2>
                    <p className="text-xs text-[#06272B]/70 mt-0.5">
                      {t.precedentIndexSub}
                    </p>
                  </div>
                  <div className="relative w-full sm:w-72">
                    <Search className="w-3.5 h-3.5 text-[#06272B]/65 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={precedentQuery}
                      onChange={(e) => setPrecedentQuery(e.target.value)}
                      placeholder={t.precedentSearchPlaceholder}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-[#F2B863] editorial-border rounded-sm text-[#06272B] placeholder:text-[#06272B]/50 focus:outline-none focus:border-[#06272B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {allCitations.map((item) => (
                    <Link
                      key={`${item.judgment.id}-${item.id}`}
                      href={`/dashboard/judgments/${item.judgment.id}`}
                      className="p-4 bg-[#F2B863] editorial-border rounded-sm hover:border-[#06272B] transition-colors flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#E87A00] font-semibold">
                            {item.statuteOrCourt}
                          </span>
                          <span
                            className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                              item.verified
                                ? "bg-[#06272B] text-[#F2B863]"
                                : "bg-[#E87A00] text-[#06272B] font-semibold"
                            }`}
                          >
                            {item.verified
                              ? t.verifiedLabel
                              : t.pendingVerificationLabel}
                          </span>
                        </div>
                        <p className="font-medium text-base text-[#06272B] mt-1.5">
                          {item.cite}
                        </p>
                        <p className="text-xs text-[#06272B]/75 mt-1 leading-relaxed">
                          {item.proposition}
                        </p>
                      </div>
                      <div className="pt-2.5 editorial-border-t flex items-center justify-between text-[11px] font-mono text-[#06272B]/75">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="w-3 h-3 text-[#06272B]" />
                          {item.judgment.caseNumber} · {t.paraWord} [
                          {item.paragraphRef}]
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {activeNav === "docket" && (
              <section className="bg-[#F7D294] editorial-border rounded-sm p-6 space-y-5">
                <div className="pb-4 editorial-border-b flex items-center justify-between">
                  <div>
                    <h2 className="font-light text-2xl text-[#06272B]">
                      {t.docketTitle}
                    </h2>
                    <p className="text-xs text-[#06272B]/70 mt-0.5">
                      {t.docketSub}
                    </p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 bg-[#E87A00] text-[#06272B] font-semibold rounded-full">
                    {urgentHearingsCount} {t.hearingsAlertBadge}
                  </span>
                </div>

                <div className="space-y-3">
                  {upcomingHearings.map((hearing) => {
                    const urgent = isWithin48Hours(hearing.scheduledAt, nowMs);
                    const { dateLabel, timeLabel, countdownLabel } =
                      formatIndianDateTime(hearing.scheduledAt, nowMs);
                    return (
                      <Link
                        key={hearing.id}
                        href={`/dashboard/judgments/${hearing.judgmentId}`}
                        className={`p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                          urgent
                            ? "bg-[#06272B] text-[#F2B863]"
                            : "bg-[#F2B863] editorial-border text-[#06272B] hover:border-[#06272B]"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {urgent && (
                              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#E87A00] text-[#06272B] font-semibold rounded-full">
                                {t.urgent48hBadge}
                              </span>
                            )}
                            <span className="font-mono text-xs font-semibold">
                              {hearing.caseNumber}
                            </span>
                            <span className="font-mono text-xs opacity-70">
                              · {hearing.stage}
                            </span>
                          </div>
                          <p className="font-medium text-base">
                            {hearing.caseTitle} — {hearing.purpose}
                          </p>
                          <p className="text-xs opacity-75">
                            {hearing.courtName} · {hearing.courtRoom} ·{" "}
                            {hearing.presidingOfficer}
                          </p>
                        </div>
                        <div className="text-left sm:text-right shrink-0">
                          <p
                            suppressHydrationWarning
                            className="font-mono text-xs font-medium tabular-nums"
                          >
                            {dateLabel}
                          </p>
                          <p
                            suppressHydrationWarning
                            className="font-mono text-[11px] opacity-75 mt-0.5 tabular-nums"
                          >
                            {timeLabel} IST
                            {countdownLabel ? ` · ${countdownLabel}` : ""}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </DashboardShell>
  );
}
