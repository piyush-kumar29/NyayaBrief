"use client";

import Link from "next/link";

export default function GlobalError({ error, reset }) {
  return (
    <div className="min-h-screen bg-[#06272B] text-[#F2B863] flex flex-col items-center justify-center p-8 text-center gap-5">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E87A00]">
        CHAMBER WORKSPACE INTERRUPTED
      </span>
      <h1 className="font-extralight text-4xl sm:text-5xl tracking-tight max-w-xl leading-tight">
        Unable to render judicial view.
      </h1>
      <p className="font-light text-sm text-[#F7D294]/80 max-w-md leading-relaxed">
        {error?.message ||
          "An unexpected runtime exception occurred while assembling the record."}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="px-6 py-3 rounded-full bg-[#E87A00] text-[#06272B] text-sm font-semibold hover:bg-[#F2B863] transition-colors cursor-pointer"
        >
          Retry Render
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-full border border-[#F2B863]/35 text-[#F2B863] text-sm font-light hover:bg-[#F2B863]/10 transition-colors"
        >
          Return to Overview
        </Link>
      </div>
    </div>
  );
}
