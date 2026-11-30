export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#06272B] text-[#F2B863] flex flex-col items-center justify-center p-8 text-center gap-5">
      <div
        aria-hidden="true"
        className="w-12 h-12 rounded-full border-2 border-[#F2B863]/25 border-t-[#E87A00] animate-spin"
      />
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E87A00]">
        NYAYABRIEF CHAMBER
      </span>
      <p className="font-light text-sm text-[#F7D294]/80 max-w-md leading-relaxed">
        Preparing District Judiciary briefing workspace…
      </p>
    </div>
  );
}
