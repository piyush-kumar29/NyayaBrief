"use client";

import { motion } from "framer-motion";
import { LANGUAGE_OPTIONS } from "@/lib/i18n";
import { useReadingLanguage } from "@/context/LanguageContext";

/**
 * @param {Object} props
 * @param {string} [props.layoutIdPrefix]
 * @param {string} [props.value]
 * @param {(lang: string) => void} [props.onChange]
 * @param {boolean} [props.compact]
 * @param {string} [props.variant]
 */
export function LanguageSwitcher({
  layoutIdPrefix = "lang-pill",
  value,
  onChange,
  compact = false,
  variant = "light",
}) {
  const ctx = useReadingLanguage();
  const activeLang = value ?? ctx.language;
  const setLang = onChange ?? ctx.setLanguage;

  const isDark = variant === "dark";

  return (
    <div
      role="group"
      aria-label="Reading Language"
      className={`inline-flex items-center p-0.5 rounded-full border ${
        isDark
          ? "bg-[#06272B] border-[#F2B863]/25"
          : "bg-[#06272B]/[0.07] border-[#06272B]/20"
      }`}
    >
      {LANGUAGE_OPTIONS.map((opt) => {
        const isActive = activeLang === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => setLang(opt.key)}
            className={`relative rounded-full font-mono transition-colors whitespace-nowrap cursor-pointer ${
              compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
            } ${
              isActive
                ? isDark
                  ? "text-[#06272B] font-semibold"
                  : "text-[#F2B863] font-medium"
                : isDark
                ? "text-[#F2B863]/70 hover:text-[#F2B863]"
                : "text-[#06272B]/70 hover:text-[#06272B]"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutIdPrefix}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className={`absolute inset-0 rounded-full ${
                  isDark ? "bg-[#F2B863]" : "bg-[#06272B]"
                }`}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
