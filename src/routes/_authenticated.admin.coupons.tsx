import { createFileRoute } from "@tanstack/react-router";
import { coupons } from "@/lib/mock/data";

export const Route = createFileRoute("/_authenticated/admin/coupons")({
  head: () => ({ meta: [{ title: "Coupons — Admin" }] }),
  component: AdminCoupons,
});

function AdminCoupons() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Coupons</h1>
          <p className="text-muted-foreground mt-1">
            Off-peak ("slack") discounts that auto-surface on the booking page.
          </p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">
          + New coupon
        </button>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {coupons.map((c) => (
          <div
            key={c.code}
            className={`p-5 rounded-2xl ring-1 ${
              c.type === "slack" ? "ring-accent/30 bg-accent/5" : "ring-border bg-card"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono font-bold text-lg">{c.code}</span>
              <span
                className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                  c.active ? "bg-primary/10 text-primary" : "bg-card text-muted-foreground"
                }`}
              >
                {c.active ? "Active" : "Paused"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{c.desc}</p>
            <div className="mt-4 flex gap-2">
              <button className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40">
                Edit
              </button>
              <button className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-destructive/40 hover:text-destructive">
                Pause
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
