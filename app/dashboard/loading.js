export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#F2B863] text-[#06272B] flex flex-col items-center justify-center p-8 text-center gap-3">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E87A00]">
        LOADING CHAMBER DOCKET
      </span>
      <p className="font-light text-sm text-[#06272B]/80 max-w-md">
        Syncing District Court judgments and hearing timelines…
      </p>
    </div>
  );
}
