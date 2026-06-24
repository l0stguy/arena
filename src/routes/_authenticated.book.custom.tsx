import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { resources, resourceLabel } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/book/custom")({
  head: () => ({ meta: [{ title: "Custom timing — The Arena" }] }),
  component: CustomBook,
});

function CustomBook() {
  const [resourceId, setResourceId] = useState(resources[0].id);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [start, setStart] = useState("19:30");
  const [duration, setDuration] = useState(90);

  const resource = resources.find((r) => r.id === resourceId)!;
  const total = (resource.hourlyRate * duration) / 60;

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <Link to="/book" className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary">
        ← Back to grid
      </Link>
      <h1 className="mt-4 text-3xl md:text-4xl font-display font-semibold tracking-tight">Custom timing</h1>
      <p className="text-muted-foreground mt-2">
        Need 90 minutes? 45? Pick exactly when you want to play. Pricing prorates by the minute.
      </p>

      <div className="mt-8 bg-card ring-1 ring-border rounded-3xl p-6 space-y-5">
        <Field label="Resource">
          <select
            value={resourceId}
            onChange={(e) => setResourceId(e.target.value)}
            className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm focus:ring-primary outline-none"
          >
            {resources.map((r) => (
              <option key={r.id} value={r.id}>
                {resourceLabel[r.type]} · {r.name} ({formatINR(r.hourlyRate)}/hr)
              </option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Date">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </Field>
          <Field label="Start time">
            <input
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              step={300}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </Field>
        </div>

        <Field label={`Duration · ${duration} min`}>
          <input
            type="range"
            min={30}
            max={180}
            step={15}
            value={duration}
            onChange={(e) => setDuration(+e.target.value)}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
            <span>30m</span>
            <span>90m</span>
            <span>3h</span>
          </div>
        </Field>

        <div className="flex items-end justify-between pt-4 border-t border-border">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Total</div>
            <div className="font-display text-3xl text-primary">{formatINR(total)}</div>
          </div>
          <button className="bg-primary text-primary-foreground py-3 px-6 rounded-xl font-bold text-sm hover:scale-[0.98] transition-transform">
            Confirm & Pay
          </button>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
