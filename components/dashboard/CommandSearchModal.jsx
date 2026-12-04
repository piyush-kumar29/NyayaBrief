"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, FileText, CalendarClock, ArrowRight, X } from "lucide-react";
import {
  MOCK_HEARINGS,
  formatIndianDateTime,
  isWithin48Hours,
} from "@/lib/mockData";

export function CommandSearchModal({
  open,
  onClose,
  judgments,
  hearings = MOCK_HEARINGS,
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedJudgments = judgments
      .filter((j) => {
        if (!q) return true;
        return (
          j.title.toLowerCase().includes(q) ||
          j.caseNumber.toLowerCase().includes(q) ||
          j.cnrNumber.toLowerCase().includes(q) ||
          j.courtName.toLowerCase().includes(q) ||
          j.division.toLowerCase().includes(q) ||
          j.citations.some((c) => c.cite.toLowerCase().includes(q))
        );
      })
      .map((j) => ({
        kind: "judgment",
        id: j.id,
        title: j.title,
        subtitle: `${j.caseNumber} · ${j.cnrNumber} · ${j.district}`,
        badge: j.division,
        href: `/dashboard/judgments/${j.id}`,
        urgent: false,
      }));

    const matchedHearings = hearings
      .filter((h) => {
        if (!q) return isWithin48Hours(h.scheduledAt);
        return (
          h.caseTitle.toLowerCase().includes(q) ||
          h.caseNumber.toLowerCase().includes(q) ||
          h.purpose.toLowerCase().includes(q) ||
          h.courtName.toLowerCase().includes(q)
        );
      })
      .map((h) => {
        const { dateLabel, timeLabel, countdownLabel } = formatIndianDateTime(
          h.scheduledAt
        );
        return {
          kind: "hearing",
          id: h.id,
          title: `${h.caseNumber} — ${h.purpose}`,
          subtitle: `${dateLabel}, ${timeLabel} IST${countdownLabel ? ` (${countdownLabel})` : ""} · ${h.courtName}`,
          badge: isWithin48Hours(h.scheduledAt) ? "Urgent < 48h" : h.stage,
          href: `/dashboard/judgments/${h.judgmentId}`,
          urgent: isWithin48Hours(h.scheduledAt),
        };
      });

    return [...matchedJudgments, ...matchedHearings].slice(0, 8);
  }, [judgments, hearings, query]);

  const activeIdx = Math.min(selectedIndex, Math.max(0, results.length - 1));

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length === 0 ? 0 : (prev + 1) % results.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length === 0
            ? 0
            : (prev - 1 + results.length) % results.length
        );
      } else if (e.key === "Enter" && results[activeIdx]) {
        e.preventDefault();
        router.push(results[activeIdx].href);
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIdx, router, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-[#06272B]/60 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F7D294] editorial-border rounded-sm overflow-hidden shadow-2xl text-[#06272B]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 editorial-border-b">
              <Search className="w-4 h-4 text-[#06272B]/70 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search case numbers, CNR, statutes (BNS / BSA / NI Act), or courts…"
                className="w-full bg-transparent text-sm text-[#06272B] placeholder:text-[#06272B]/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-[#06272B]/70 hover:text-[#06272B] cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto divide-y divide-[#06272B]/12">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#06272B]/70">
                  No matching District Court judgments or docket entries found.
                </div>
              ) : (
                results.map((item, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={`${item.kind}-${item.id}`}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        router.push(item.href);
                        onClose();
                      }}
                      className={`w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                        active ? "bg-[#F2B863]" : "bg-[#F7D294]"
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {item.kind === "judgment" ? (
                          <FileText className="w-4 h-4 text-[#06272B] mt-0.5 shrink-0" />
                        ) : (
                          <CalendarClock
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              item.urgent ? "text-[#E87A00]" : "text-[#06272B]"
                            }`}
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#06272B] truncate">
                            {item.title}
                          </p>
                          <p className="font-mono text-[11px] text-[#06272B]/70 truncate mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            item.urgent
                              ? "bg-[#E87A00] text-[#06272B] font-semibold"
                              : "bg-[#06272B] text-[#F2B863]"
                          }`}
                        >
                          {item.badge}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#06272B]/70" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#F2B863] editorial-border-t flex items-center justify-between font-mono text-[10px] text-[#06272B]/75">
              <span>↑↓ Navigate · ↵ Open Case Brief</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
