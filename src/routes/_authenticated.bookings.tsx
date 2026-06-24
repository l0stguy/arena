import { createFileRoute } from "@tanstack/react-router";
import { myBookings, resources, resourceLabel } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/bookings")({
  head: () => ({ meta: [{ title: "My bookings — The Arena" }] }),
  component: BookingsPage,
});

function BookingsPage() {
  const upcoming = myBookings.filter((b) => b.status === "upcoming");
  const past = myBookings.filter((b) => b.status !== "upcoming");

  return (
    <main className="max-w-5xl mx-auto px-6 py-10 space-y-12">
      <header>
        <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight">My bookings</h1>
        <p className="text-muted-foreground mt-2">Manage upcoming sessions and revisit past ones.</p>
      </header>

      <Section title="Upcoming" bookings={upcoming} cta="Cancel" />
      <Section title="History" bookings={past} cta="Book again" />
    </main>
  );
}

function Section({
  title,
  bookings,
  cta,
}: {
  title: string;
  bookings: typeof myBookings;
  cta: string;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs font-bold uppercase tracking-widest text-primary">{title}</h2>
      <div className="bg-card ring-1 ring-border rounded-2xl divide-y divide-border">
        {bookings.length === 0 && (
          <div className="p-6 text-sm text-muted-foreground">Nothing here yet.</div>
        )}
        {bookings.map((b) => {
          const r = resources.find((x) => x.id === b.resourceId)!;
          const start = new Date(b.start);
          return (
            <div key={b.id} className="p-5 flex flex-wrap items-center gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="font-semibold">{r.name}</div>
                <div className="text-xs text-muted-foreground">
                  {resourceLabel[r.type]} · {r.subtitle}
                </div>
              </div>
              <div className="text-sm">
                <div>
                  {start.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                </div>
                <div className="text-xs text-muted-foreground">
                  {start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
              <div className="font-mono font-bold text-primary">{formatINR(b.total)}</div>
              <button className="text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40">
                {cta}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
