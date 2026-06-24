import { createFileRoute } from "@tanstack/react-router";
import { repeatCustomers } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/customers")({
  head: () => ({ meta: [{ title: "Customers — Admin" }] }),
  component: AdminCustomers,
});

function AdminCustomers() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-display font-semibold tracking-tight">Customers</h1>
        <p className="text-muted-foreground mt-1">Spot regulars, dormant players, and high-spenders.</p>
      </header>
      <div className="bg-card ring-1 ring-border rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_80px_100px_80px] gap-4 p-4 border-b border-border text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          <span>Customer</span>
          <span>Visits</span>
          <span>Last seen</span>
          <span className="text-right">Lifetime</span>
          <span />
        </div>
        {repeatCustomers.map((c) => (
          <div key={c.name} className="grid grid-cols-[1fr_80px_80px_100px_80px] gap-4 p-4 border-b border-border last:border-0 items-center">
            <span className="font-semibold">{c.name}</span>
            <span className="text-sm text-muted-foreground">{c.visits}</span>
            <span className="text-sm text-muted-foreground">{c.lastSeen}</span>
            <span className="text-right font-mono font-bold text-primary">{formatINR(c.spend)}</span>
            <button className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40">
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
