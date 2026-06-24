export function CouponStrip({
  code = "SLACK40",
  message = "Use code SLACK40 for 40% off bookings before 4PM today.",
}: { code?: string; message?: string }) {
  return (
    <div className="bg-accent/10 border border-accent/20 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="text-accent font-semibold uppercase tracking-widest text-xs">
          Off-Peak Special
        </span>
        <p className="text-sm text-accent/80">{message}</p>
      </div>
      <button
        onClick={() => navigator.clipboard?.writeText(code)}
        className="text-xs font-bold text-accent border border-accent/30 rounded-md px-3 py-1.5 hover:bg-accent/10 transition-colors self-start sm:self-auto"
      >
        Apply {code}
      </button>
    </div>
  );
}
