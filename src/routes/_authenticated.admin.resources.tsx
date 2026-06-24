import { createFileRoute } from "@tanstack/react-router";
import { resources, resourceLabel } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/resources")({
  head: () => ({ meta: [{ title: "Resources — Admin" }] }),
  component: AdminResources,
});

function AdminResources() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Resources</h1>
          <p className="text-muted-foreground mt-1">Turfs, snooker tables and PS5 stations + pricing.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">
          + Add resource
        </button>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {resources.map((r) => (
          <div key={r.id} className="bg-card ring-1 ring-border rounded-2xl p-5 flex items-center gap-4">
            <div className="size-12 rounded-xl bg-background ring-1 ring-border grid place-items-center text-[10px] font-bold uppercase tracking-tighter text-primary">
              {resourceLabel[r.type]}
            </div>
            <div className="flex-1">
              <div className="font-semibold">{r.name}</div>
              <div className="text-xs text-muted-foreground">{r.subtitle}</div>
            </div>
            <div className="text-right">
              <div className="font-display text-lg text-primary">{formatINR(r.hourlyRate)}</div>
              <div className="text-[10px] text-muted-foreground uppercase">/hr</div>
            </div>
            <button className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40">
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
