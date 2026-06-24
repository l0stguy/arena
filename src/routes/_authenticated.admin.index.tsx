import { createFileRoute } from "@tanstack/react-router";
import { adminKPIs, occupancyHeatmap, repeatCustomers, posRevenueToday } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Owner's Pulse — The Arena" }] }),
  component: AdminPulse,
});

function AdminPulse() {
  const k = adminKPIs;
  const pos = posRevenueToday();
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-display font-semibold tracking-tight">Owner's Pulse</h1>
        <p className="text-muted-foreground mt-1">Live for today · {new Date().toLocaleDateString("en-IN")}</p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <Kpi label="Bookings revenue" value={formatINR(k.revenueToday)} delta={`+${(k.revenueDelta * 100).toFixed(1)}%`} accent />
        <Kpi label="POS revenue" value={formatINR(pos)} delta="counter" />
        <Kpi label="Occupancy" value={`${Math.round(k.occupancyToday * 100)}%`} delta="peak" />
        <Kpi label="Repeat rate" value={`${Math.round(k.repeatRate * 100)}%`} delta="30d" />
        <Kpi label="Loyalty issued" value={`${(k.loyaltyIssued / 1000).toFixed(1)}k`} delta="pts" />
      </div>

      <section className="bg-card ring-1 ring-border rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Occupancy heatmap</h2>
          <span className="text-xs text-muted-foreground">Last 7 days × 16:00–24:00</span>
        </div>
        <div className="space-y-1">
          {occupancyHeatmap.map((row, i) => (
            <div key={i} className="grid grid-cols-9 gap-1 items-center">
              <div className="text-[10px] font-mono uppercase text-muted-foreground">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
              </div>
              {row.map((v, j) => (
                <div
                  key={j}
                  className="h-7 rounded-sm"
                  style={{ backgroundColor: `color-mix(in oklab, var(--color-primary) ${Math.round(v * 100)}%, transparent)` }}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Top repeat customers</h2>
        <div className="bg-card ring-1 ring-border rounded-2xl divide-y divide-border">
          {repeatCustomers.map((c) => (
            <div key={c.name} className="p-4 flex items-center gap-4">
              <div className="flex-1 font-semibold">{c.name}</div>
              <div className="text-xs text-muted-foreground w-20">{c.visits} visits</div>
              <div className="text-xs text-muted-foreground w-20">Last {c.lastSeen}</div>
              <div className="font-mono font-bold text-primary w-28 text-right">{formatINR(c.spend)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Kpi({ label, value, delta, accent }: { label: string; value: string; delta: string; accent?: boolean }) {
  return (
    <div className={`p-5 rounded-2xl ring-1 ${accent ? "ring-primary/40 bg-primary/5" : "ring-border bg-card"}`}>
      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={`mt-2 font-display text-2xl ${accent ? "text-primary" : ""}`}>{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{delta}</div>
    </div>
  );
}
