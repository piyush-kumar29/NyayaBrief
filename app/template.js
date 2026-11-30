"use client";

import { motion } from "framer-motion";

export default function RootTemplate({ children }) {
  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{
          duration: 0.36,
          times: [0, 0.72, 1],
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[95] bg-gradient-to-r from-[#06272B] via-[#E87A00] to-[#F2B863]"
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: 1,
          y: 0,
          transitionEnd: { transform: "none" },
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
