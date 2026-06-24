import { createFileRoute } from "@tanstack/react-router";
import { TopNav } from "@/components/topnav";
import { memberships } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Memberships — The Arena" },
      { name: "description", content: "Pro and Squad plans for regulars. Discounts, multipliers, free hours." },
      { property: "og:title", content: "Memberships — The Arena" },
      { property: "og:description", content: "Pick the plan that fits your floor habits." },
    ],
  }),
  component: MembershipPage,
});

function MembershipPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <main className="max-w-6xl mx-auto px-6 py-10">
        <header className="mb-10 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-display font-semibold tracking-tight">
            Memberships built for regulars.
          </h1>
          <p className="text-muted-foreground mt-3">
            Most of our players come back twice a week. These plans pay for themselves on the third booking.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {memberships.map((m) => (
            <div
              key={m.name}
              className={`p-7 rounded-3xl ring-1 flex flex-col ${
                m.featured
                  ? "ring-primary bg-primary/5 shadow-[0_0_40px_-15px_var(--color-primary)]"
                  : "ring-border bg-card"
              }`}
            >
              {m.featured && (
                <div className="self-start text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 ring-1 ring-primary/30 rounded-full px-2 py-0.5 mb-4">
                  Most popular
                </div>
              )}
              <div className="font-display text-2xl">{m.name}</div>
              <div className="mt-2 font-display text-4xl text-primary">
                {m.price === 0 ? "Free" : formatINR(m.price)}
                {m.price !== 0 && <span className="text-sm text-muted-foreground">/{m.name === "Squad Annual" ? "yr" : "mo"}</span>}
              </div>
              <ul className="mt-6 space-y-2 text-sm flex-1">
                {m.perks.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-primary">·</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`mt-6 w-full py-3 rounded-xl font-bold text-sm transition-transform hover:scale-[0.98] ${
                  m.featured
                    ? "bg-primary text-primary-foreground"
                    : "bg-card ring-1 ring-border hover:ring-primary/40"
                }`}
              >
                {m.cta}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
