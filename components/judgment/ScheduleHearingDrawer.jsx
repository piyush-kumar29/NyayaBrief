"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CalendarPlus } from "lucide-react";
import { isWithin48Hours } from "@/lib/mockData";
import { extractFieldErrors, scheduleHearingSchema } from "@/lib/validations";
import { scheduleHearingAction } from "@/app/actions/judgmentActions";

export function ScheduleHearingDrawer({
  open,
  onClose,
  judgmentId,
  caseNumber,
  caseTitle,
  defaultCourtName,
  defaultOfficer,
  onSchedule,
}) {
  const [date, setDate] = useState("2026-12-01");
  const [time, setTime] = useState("10:30");
  const [courtRoom, setCourtRoom] = useState("Room 309, Central Wing");
  const [stage, setStage] = useState("Arguments");
  const [purpose, setPurpose] = useState(
    "Compliance reporting & verification of deposit receipt"
  );
  const [fieldErrors, setFieldErrors] = useState(
    /** @type {Record<string, string | undefined>} */ ({})
  );
  const [serverError, setServerError] = useState("");
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError("");
    setFieldErrors({});

    const parsed = scheduleHearingSchema.safeParse({
      date,
      time,
      stage,
      courtRoom,
      purpose,
    });

    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    startTransition(async () => {
      const result = await scheduleHearingAction({
        judgmentId,
        caseNumber,
        caseTitle,
        defaultCourtName,
        defaultOfficer,
        ...parsed.data,
      });

      if (!result.ok || !result.hearing) {
        setServerError(result.error || "Unable to schedule hearing.");
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        return;
      }

      onSchedule(result.hearing);
      onClose();
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#06272B]/55 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F7D294] text-[#06272B] editorial-border-l flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            <div>
              <div className="px-6 py-5 editorial-border-b flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CalendarPlus className="w-4 h-4 text-[#E87A00]" />
                  <div>
                    <h3 className="font-display font-medium text-lg tracking-[-0.02em] text-[#06272B]">
                      Schedule Hearing
                    </h3>
                    <p className="font-mono text-[11px] text-[#06272B]/65">
                      {caseNumber}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1.5 text-[#06272B]/60 hover:text-[#06272B] transition-colors cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                id="schedule-hearing-form"
                onSubmit={handleSubmit}
                noValidate
                className="p-6 space-y-5"
              >
                {serverError && (
                  <div className="p-3 bg-[#9E2A2B]/10 border border-[#9E2A2B]/35 rounded-lg text-xs text-[#9E2A2B]">
                    {serverError}
                  </div>
                )}

                <div className="p-3.5 bg-[#F2B863] editorial-border rounded-xl">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#06272B]/60">
                    Bench &amp; Presiding Officer
                  </p>
                  <p className="text-xs font-medium text-[#06272B] mt-1">
                    {defaultCourtName}
                  </p>
                  <p className="font-mono text-[11px] text-[#06272B]/70 mt-0.5">
                    {defaultOfficer}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="hr-date"
                      className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/65 mb-1.5"
                    >
                      Hearing Date
                    </label>
                    <input
                      id="hr-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F2B863]/70 border border-[#06272B]/25 rounded-lg text-[#06272B] focus:outline-none focus:border-[#06272B] transition-colors"
                    />
                    {fieldErrors.date && (
                      <p className="mt-1 font-mono text-[10px] text-[#9E2A2B]">
                        {fieldErrors.date}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="hr-time"
                      className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/65 mb-1.5"
                    >
                      Time (IST)
                    </label>
                    <input
                      id="hr-time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-[#F2B863]/70 border border-[#06272B]/25 rounded-lg text-[#06272B] focus:outline-none focus:border-[#06272B] transition-colors"
                    />
                    {fieldErrors.time && (
                      <p className="mt-1 font-mono text-[10px] text-[#9E2A2B]">
                        {fieldErrors.time}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="hr-stage"
                      className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/65 mb-1.5"
                    >
                      Stage
                    </label>
                    <select
                      id="hr-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#F2B863]/70 border border-[#06272B]/25 rounded-lg text-[#06272B] focus:outline-none focus:border-[#06272B] transition-colors"
                    >
                      <option value="Arguments">Arguments</option>
                      <option value="Evidence">Evidence</option>
                      <option value="Orders">Orders</option>
                      <option value="Framing of Issues">Framing of Issues</option>
                      <option value="Compliance">Compliance</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="hr-room"
                      className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/65 mb-1.5"
                    >
                      Court Room
                    </label>
                    <input
                      id="hr-room"
                      type="text"
                      value={courtRoom}
                      onChange={(e) => setCourtRoom(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#F2B863]/70 border border-[#06272B]/25 rounded-lg text-[#06272B] focus:outline-none focus:border-[#06272B] transition-colors"
                    />
                    {fieldErrors.courtRoom && (
                      <p className="mt-1 font-mono text-[10px] text-[#9E2A2B]">
                        {fieldErrors.courtRoom}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hr-purpose"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#06272B]/65 mb-1.5"
                  >
                    Purpose / Cause-List Note
                  </label>
                  <textarea
                    id="hr-purpose"
                    rows={3}
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#F2B863]/70 border border-[#06272B]/25 rounded-lg text-[#06272B] focus:outline-none focus:border-[#06272B] resize-none transition-colors"
                  />
                  {fieldErrors.purpose && (
                    <p className="mt-1 font-mono text-[10px] text-[#9E2A2B]">
                      {fieldErrors.purpose}
                    </p>
                  )}
                </div>

                {isWithin48Hours(`${date}T${time}:00+05:30`) && (
                  <div className="p-3.5 bg-[#06272B] text-[#F2B863] rounded-xl border border-[#E87A00]/40">
                    <p className="font-mono text-[11px] text-[#F7D294]">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E87A00] mr-2 align-middle" />
                      This date falls within 48 hours and will trigger a 48h
                      urgent docket alert.
                    </p>
                  </div>
                )}
              </form>
            </div>

            <div className="px-6 py-4 editorial-border-t bg-[#F2B863] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#06272B]/70 hover:text-[#06272B] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="schedule-hearing-form"
                disabled={isPending}
                className="px-5 py-2.5 rounded-full bg-[#E87A00] text-[#06272B] text-xs font-semibold hover:bg-[#06272B] hover:text-[#F2B863] transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isPending ? "Saving…" : "Add to Docket"}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
