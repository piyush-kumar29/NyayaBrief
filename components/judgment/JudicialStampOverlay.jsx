"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export function JudicialStampOverlay({ label, stampKey, onFinish }) {
  useEffect(() => {
    if (!label) return;
    const timer = window.setTimeout(() => {
      onFinish();
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [label, stampKey, onFinish]);

  return (
    <AnimatePresence>
      {label && (
        <motion.div
          key={stampKey}
          initial={{ opacity: 0, y: -12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 380, damping: 28 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[85] pointer-events-none"
        >
          <div className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#06272B] border border-[#E87A00] shadow-lg">
            <motion.span
              initial={{ scale: 0.8, opacity: 0.9 }}
              animate={{ scale: 1.85, opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-[#E87A00]"
            />
            <CheckCircle2 className="w-3.5 h-3.5 text-[#E87A00]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#F2B863]">
              {label}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
