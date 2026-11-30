"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

const STEPS = [
  {
    key: "extracting",
    label: "Extracting Order",
    sub: "Parsing certified copy text & eCourts CNR metadata",
  },
  {
    key: "distilling",
    label: "Distilling Ratio Decidendi",
    sub: "Structuring legal holdings & plain-English brief",
  },
  {
    key: "ready",
    label: "Verifying Citations",
    sub: "Cross-checking BNS, BNSS, BSA & SCC authorities",
  },
];

export function ScalesBalanceTransition({ step }) {
  const activeIdx =
    step === "extracting" ? 0 : step === "distilling" ? 1 : 2;
  const progressPercent =
    step === "extracting" ? 34 : step === "distilling" ? 76 : 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 z-30 bg-[#06272B]/96 backdrop-blur-xl flex flex-col justify-center p-7 sm:p-8 text-[#F2B863]"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#E87A00]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NyayaBrief AI Pipeline</span>
          </div>
          <span className="font-mono text-xs text-[#F2B863]/80 tabular-nums">
            {progressPercent}%
          </span>
        </div>

        <div className="relative h-1.5 w-full rounded-full bg-[#F2B863]/15 overflow-hidden">
          <motion.div
            initial={{ width: "8%" }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-[#E87A00] to-[#F2B863]"
          />
        </div>

        <div className="space-y-3">
          {STEPS.map((item, idx) => {
            const completed = idx < activeIdx || step === "ready";
            const active = idx === activeIdx && step !== "ready";
            return (
              <div
                key={item.key}
                className={`p-3.5 rounded-sm border transition-colors flex items-start gap-3 ${
                  active
                    ? "bg-[#F2B863]/10 border-[#E87A00]/60"
                    : completed
                    ? "bg-[#F2B863]/15 border-[#F2B863]/35"
                    : "bg-black/15 border-[#F2B863]/10 opacity-50"
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#E87A00]" />
                  ) : active ? (
                    <Loader2 className="w-4 h-4 text-[#F2B863] animate-spin" />
                  ) : (
                    <span className="block w-4 h-4 rounded-full border border-[#F2B863]/30" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F2B863]">
                    {item.label}
                  </p>
                  <p className="font-mono text-[10px] text-[#F7D294]/70 mt-0.5 truncate">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
