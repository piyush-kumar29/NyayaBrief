import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#06272B] text-[#F2B863] flex flex-col items-center justify-center p-8 text-center gap-5">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E87A00]">
        404 · RECORD NOT FOUND
      </span>
      <h1 className="font-extralight text-4xl sm:text-5xl tracking-tight max-w-xl leading-tight">
        This judgment or chamber route is outside the docket.
      </h1>
      <p className="font-light text-sm text-[#F7D294]/80 max-w-md leading-relaxed">
        Verify the CNR identifier or return to the District Court chamber
        workspace to browse available orders.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
        <Link
          href="/dashboard"
          className="px-6 py-3 rounded-full bg-[#E87A00] text-[#06272B] text-sm font-semibold hover:bg-[#F2B863] transition-colors"
        >
          Open Workspace
        </Link>
        <Link
          href="/"
          className="px-6 py-3 rounded-full border border-[#F2B863]/35 text-[#F2B863] text-sm font-light hover:bg-[#F2B863]/10 transition-colors"
        >
          Landing Overview
        </Link>
      </div>
    </div>
  );
}
