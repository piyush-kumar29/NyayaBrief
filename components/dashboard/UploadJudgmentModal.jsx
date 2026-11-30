"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Upload, X, FileCheck2, Sparkles } from "lucide-react";
import { ScalesBalanceTransition } from "@/components/judgment/ScalesBalanceTransition";
import { extractFieldErrors, uploadJudgmentSchema } from "@/lib/validations";

export function UploadJudgmentModal({ open, onClose, onCreateJudgment }) {
  const router = useRouter();
  const fileRef = useRef(/** @type {HTMLInputElement | null} */ (null));
  const [mode, setMode] = useState("file");
  const [selectedFile, setSelectedFile] = useState(
    /** @type {File | null} */ (null)
  );
  const [pastedText, setPastedText] = useState("");
  const [caseNumber, setCaseNumber] = useState("CS (DJ) 519/2026");
  const [title, setTitle] = useState(
    "Aarav Logistics Pvt. Ltd. v. Yamuna Cold Chain Services"
  );
  const [courtName, setCourtName] = useState(
    "District Judge-03, Shahdara, Karkardooma Courts"
  );
  const [division, setDivision] = useState("Commercial");
  const [balanceStep, setBalanceStep] = useState(
    /** @type {string | null} */ (null)
  );
  const [fieldErrors, setFieldErrors] = useState(
    /** @type {Record<string, string | undefined>} */ ({})
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || balanceStep) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, balanceStep, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});

    const parsed = uploadJudgmentSchema.safeParse({
      mode,
      hasFile: Boolean(selectedFile),
      pastedText,
      caseNumber,
      title,
      courtName,
      division,
    });

    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setBalanceStep("extracting");

    const distillTimer = window.setTimeout(() => {
      setBalanceStep((curr) => (curr === "extracting" ? "distilling" : curr));
    }, 420);

    try {
      let fetchPromise;
      if (mode === "file" && selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("caseNumber", caseNumber);
        formData.append("title", title);
        formData.append("courtName", courtName);
        formData.append("division", division);
        fetchPromise = fetch("/api/judgments/upload", {
          method: "POST",
          body: formData,
        });
      } else {
        fetchPromise = fetch("/api/judgments/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: `${caseNumber || "Order"}.txt`,
            text: pastedText,
            caseNumber,
            title,
            courtName,
            division,
          }),
        });
      }

      const [res] = await Promise.all([
        fetchPromise,
        new Promise((resolve) => window.setTimeout(resolve, 950)),
      ]);

      window.clearTimeout(distillTimer);

      const data = await res.json();

      if (!res.ok || !data.judgment) {
        setError(data.error || "Failed to process judgment.");
        setBalanceStep(null);
        return;
      }

      setBalanceStep("ready");

      window.setTimeout(() => {
        if (!data.judgment) return;
        onCreateJudgment(data.judgment);
        setBalanceStep(null);
        setSelectedFile(null);
        setPastedText("");
        onClose();
        router.push(`/dashboard/judgments/${data.judgment.id}?fresh=1`);
      }, 620);
    } catch {
      window.clearTimeout(distillTimer);
      setError("Network error while uploading judgment.");
      setBalanceStep(null);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#06272B]/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            if (!balanceStep) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-[#F7D294] editorial-border rounded-sm overflow-hidden shadow-2xl text-[#06272B]"
          >
            <AnimatePresence>
              {balanceStep && <ScalesBalanceTransition step={balanceStep} />}
            </AnimatePresence>

            <div className="px-6 py-4 editorial-border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E87A00]" />
                <h2 className="font-light text-xl text-[#06272B]">
                  Upload &amp; Analyze Judgment
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={Boolean(balanceStep)}
                className="p-1 text-[#06272B]/70 hover:text-[#06272B] disabled:opacity-40 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 space-y-4"
            >
              <div className="inline-flex p-0.5 bg-[#F2B863] editorial-border rounded-full">
                <button
                  type="button"
                  onClick={() => {
                    setMode("file");
                    setFieldErrors({});
                  }}
                  className={`px-3.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                    mode === "file"
                      ? "bg-[#06272B] text-[#F2B863]"
                      : "text-[#06272B]/70 hover:text-[#06272B]"
                  }`}
                >
                  PDF / TXT Upload
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("paste");
                    setFieldErrors({});
                  }}
                  className={`px-3.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                    mode === "paste"
                      ? "bg-[#06272B] text-[#F2B863]"
                      : "text-[#06272B]/70 hover:text-[#06272B]"
                  }`}
                >
                  Paste Order Text
                </button>
              </div>

              {error && (
                <div className="p-3 bg-[#9E2A2B]/10 border border-[#9E2A2B]/35 text-xs text-[#9E2A2B]">
                  {error}
                </div>
              )}

              {mode === "file" ? (
                <div>
                  <div
                    onClick={() => fileRef.current?.click()}
                    className="cursor-pointer p-5 bg-[#F2B863] border border-dashed border-[#06272B]/35 hover:border-[#06272B] rounded-sm text-center transition-colors"
                  >
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".pdf,.txt,application/pdf,text/plain"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0] || null;
                        setSelectedFile(f);
                        setFieldErrors((prev) => ({ ...prev, file: undefined }));
                      }}
                    />
                    {selectedFile ? (
                      <div className="flex items-center justify-center gap-2 text-sm text-[#06272B] font-medium">
                        <FileCheck2 className="w-4 h-4 text-[#E87A00]" />
                        <span>{selectedFile.name}</span>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <Upload className="w-5 h-5 mx-auto text-[#E87A00]" />
                        <p className="text-sm font-medium text-[#06272B]">
                          Click to attach District Court PDF or TXT order
                        </p>
                        <p className="text-xs text-[#06272B]/70">
                          Text is extracted, summarized, and persisted on the
                          server
                        </p>
                      </div>
                    )}
                  </div>
                  {fieldErrors.file && (
                    <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                      {fieldErrors.file}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="upload-paste"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70 mb-1"
                  >
                    Judgment / Certified Order Text
                  </label>
                  <textarea
                    id="upload-paste"
                    rows={4}
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    placeholder="Paste paragraphs from the District Court judgment (minimum 40 characters)…"
                    className="w-full px-3 py-2 text-xs leading-relaxed bg-[#F2B863]/55 border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                  />
                  {fieldErrors.pastedText && (
                    <p className="mt-1 font-mono text-[11px] text-[#9E2A2B]">
                      {fieldErrors.pastedText}
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="upload-case"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70 mb-1"
                  >
                    Case Number
                  </label>
                  <input
                    id="upload-case"
                    type="text"
                    value={caseNumber}
                    onChange={(e) => setCaseNumber(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="upload-div"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70 mb-1"
                  >
                    Court Division
                  </label>
                  <select
                    id="upload-div"
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#F2B863] border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="Criminal">Criminal</option>
                    <option value="Civil">Civil</option>
                    <option value="Family">Family</option>
                    <option value="MACT">MACT</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="upload-title"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70 mb-1"
                >
                  Case Title
                </label>
                <input
                  id="upload-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                />
              </div>

              <div>
                <label
                  htmlFor="upload-court"
                  className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/70 mb-1"
                >
                  Court &amp; District Bench
                </label>
                <input
                  id="upload-court"
                  type="text"
                  value={courtName}
                  onChange={(e) => setCourtName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-transparent border border-[#06272B]/30 text-[#06272B] focus:outline-none focus:border-[#06272B]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-[#06272B]/70 hover:text-[#06272B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(balanceStep)}
                  className="px-6 py-2.5 rounded-full bg-[#E87A00] text-[#06272B] text-xs font-semibold hover:bg-[#d56f00] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {balanceStep ? "Processing…" : "Analyze & Open Brief"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
