"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function CertifiedSealTransition({ caseNumber, onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 460);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1, backdropFilter: "blur(16px)" }}
      animate={{ opacity: 0, backdropFilter: "blur(0px)" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[90] pointer-events-none bg-[#06272B]/75 flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scaleX: 0.3, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.42, ease: "easeOut" }}
        className="w-48 h-[1px] bg-gradient-to-r from-transparent via-[#F2B863] to-transparent mb-3"
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F2B863]">
        {caseNumber}
      </span>
    </motion.div>
  );
}
