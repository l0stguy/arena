import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SlotGrid } from "@/components/slot-grid";
import { CouponStrip } from "@/components/coupon-strip";
import { resourceLabel, type Resource } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/book")({
  head: () => ({
    meta: [{ title: "Book a slot — The Arena" }],
  }),
  component: BookPage,
});

function BookPage() {
  const [filter, setFilter] = useState<"all" | Resource["type"]>("all");
  const [selection, setSelection] = useState<{ resource: Resource; hour: number } | null>(null);
  const total = selection ? selection.resource.hourlyRate : 0;

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <header className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight">
          Secure your spot on the floor.
        </h1>
        <p className="text-muted-foreground max-w-[60ch]">
          Live availability across turf, snooker and PS5. Off-peak coupons auto-apply at checkout.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <CouponStrip />

          <div className="flex flex-wrap gap-2">
            {(["all", "turf", "snooker", "ps5"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-full ring-1 transition-colors ${
                  filter === t
                    ? "bg-primary text-primary-foreground ring-primary"
                    : "bg-card text-muted-foreground ring-border hover:ring-primary/40"
                }`}
              >
                {t === "all" ? "All resources" : resourceLabel[t]}
              </button>
            ))}
            <Link
              to="/book/custom"
              className="ml-auto px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-full bg-card text-accent ring-1 ring-accent/30 hover:bg-accent/10"
            >
              Custom timing →
            </Link>
          </div>

          <div className="bg-card ring-1 ring-border rounded-2xl p-5 overflow-x-auto">
            <SlotGrid filter={filter} onSelect={setSelection} />
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="bg-card p-6 rounded-2xl ring-1 ring-border sticky top-24">
            <h2 className="text-lg font-display font-medium mb-6">Your Booking</h2>
            <div className="space-y-4 mb-8">
              <Row k="Resource" v={selection?.resource.name ?? "—"} />
              <Row
                k="Time"
                v={
                  selection
                    ? `${String(selection.hour).padStart(2, "0")}:00 – ${String(selection.hour + 1).padStart(2, "0")}:00`
                    : "—"
                }
              />
              <Row k="Base Rate" v={selection ? formatINR(selection.resource.hourlyRate) : "—"} />
              <div className="pt-4 border-t border-border flex justify-between">
                <span className="text-base font-semibold">Total</span>
                <span className="text-base font-bold text-primary">{formatINR(total)}</span>
              </div>
            </div>
            <button
              disabled={!selection}
              className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-xl font-bold text-sm ring-2 ring-primary/20 hover:scale-[0.98] transition-transform disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Confirm & Pay
            </button>
            <p className="text-[10px] text-muted-foreground text-center mt-3">
              Earn {selection ? Math.round(total / 10) : 0} loyalty points on this booking.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-sm text-muted-foreground">{k}</span>
      <span className="text-sm font-medium">{v}</span>
    </div>
  );
}
