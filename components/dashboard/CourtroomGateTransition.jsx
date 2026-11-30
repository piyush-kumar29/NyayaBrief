"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const GATE_STORAGE_KEY = "nyayabrief_gate_entry";

export function CourtroomGateTransition({ role, onOpeningStateChange }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const shouldPlay = window.sessionStorage.getItem(GATE_STORAGE_KEY) === "1";
    if (!shouldPlay) return;

    window.sessionStorage.removeItem(GATE_STORAGE_KEY);

    const rafId = window.requestAnimationFrame(() => {
      setVisible(true);
      onOpeningStateChange?.(true);
    });

    const timerId = window.setTimeout(() => {
      setVisible(false);
      onOpeningStateChange?.(false);
    }, 1020);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [onOpeningStateChange]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 1.0, times: [0, 0.82, 1], ease: "easeOut" }}
      className="fixed inset-0 z-[100] pointer-events-none flex overflow-hidden"
    >
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{
          delay: 0.24,
          duration: 0.68,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="relative w-1/2 h-full bg-[#06272B] border-r border-[#F2B863]/25"
      >
        <div className="absolute inset-5 sm:inset-8 border border-[#F2B863]/15 pointer-events-none" />
      </motion.div>

      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: "100%" }}
        transition={{
          delay: 0.24,
          duration: 0.68,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="relative w-1/2 h-full bg-[#06272B] border-l border-[#F2B863]/25"
      >
        <div className="absolute inset-5 sm:inset-8 border border-[#F2B863]/15 pointer-events-none" />
      </motion.div>

      <motion.div
        initial={{ scaleY: 0, opacity: 1 }}
        animate={{ scaleY: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 0.52, times: [0, 0.5, 1], ease: "easeOut" }}
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-20 w-[2px] origin-center bg-gradient-to-b from-transparent via-[#E87A00] to-transparent"
      />

      <motion.div
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: [0, 1, 0], y: [4, 0, -4] }}
        transition={{ duration: 0.65, times: [0, 0.35, 1] }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 px-4 py-1.5 rounded-full bg-[#06272B] border border-[#F2B863]/40"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2B863] whitespace-nowrap">
          CHAMBER ACCESS GRANTED • {(role || "COUNSEL").toUpperCase()}
        </span>
      </motion.div>
    </motion.div>
  );
}
