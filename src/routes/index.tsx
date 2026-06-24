import { createFileRoute, Link } from "@tanstack/react-router";
import { TopNav } from "@/components/topnav";
import { resourceLabel, resources, leaderboard, memberships, badges } from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Arena — Book turf, snooker & PS5 in seconds" },
      {
        name: "description",
        content:
          "Live availability, off-peak deals, loyalty points, badges & leaderboards. Your neighborhood game center, online.",
      },
      { property: "og:title", content: "The Arena — Book turf, snooker & PS5" },
      { property: "og:description", content: "Live availability, loyalty rewards & off-peak deals." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <main className="max-w-7xl mx-auto px-6">
        {/* hero */}
        <section className="py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary">
              <span className="size-2 rounded-full bg-primary animate-pulse" /> Live · 42 players in venue
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight leading-[1.05] text-balance">
              Secure your spot on the floor.
            </h1>
            <p className="max-w-[56ch] text-lg text-muted-foreground text-pretty">
              Live availability for 5-a-side turf, pro snooker tables, and PS5 competitive lounges.
              Earn points, climb the leaderboard, unlock badges with every booking.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/book"
                className="bg-primary text-primary-foreground py-3 px-6 rounded-xl font-bold text-sm ring-2 ring-primary/30 hover:scale-[0.98] transition-transform"
              >
                Book a slot →
              </Link>
              <Link
                to="/membership"
                className="bg-card text-foreground py-3 px-6 rounded-xl font-medium text-sm ring-1 ring-border hover:ring-primary/40 transition-colors"
              >
                See memberships
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-card rounded-3xl ring-1 ring-border p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg">Tonight's leaderboard</h3>
                <Link to="/leaderboard" className="text-[10px] font-bold uppercase tracking-widest text-accent">
                  See all
                </Link>
              </div>
              <div className="space-y-3">
                {leaderboard.slice(0, 5).map((p) => (
                  <div key={p.rank} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-primary w-6">{String(p.rank).padStart(2, "0")}</span>
                      <span>{p.name}</span>
                    </span>
                    <span className="font-mono font-bold">{p.points.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* resource trio */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-20">
          {(["turf", "snooker", "ps5"] as const).map((t) => {
            const sample = resources.find((r) => r.type === t)!;
            return (
              <Link
                key={t}
                to="/book"
                className="bg-card ring-1 ring-border rounded-3xl p-6 hover:ring-primary/50 transition-colors group"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  {resourceLabel[t]}
                </div>
                <div className="mt-6 font-display text-3xl">{sample.name}</div>
                <p className="mt-1 text-sm text-muted-foreground">{sample.subtitle}</p>
                <div className="mt-8 flex items-end justify-between">
                  <span className="font-display text-2xl">
                    {formatINR(sample.hourlyRate)}
                    <span className="text-sm text-muted-foreground">/hr</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary group-hover:translate-x-1 transition-transform">
                    Book →
                  </span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* gamification preview */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border pt-16 pb-20">
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-primary uppercase tracking-widest">Loyalty Points</h3>
            <p className="font-display text-3xl">Earn on every play</p>
            <p className="text-sm text-muted-foreground">
              1 point per ₹10 spent. 2× on Pro Monthly. Redeem for free hours, gear, or tournament entries.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-accent uppercase tracking-widest">Badges & Streaks</h3>
            <p className="font-display text-3xl">Build a player identity</p>
            <p className="text-sm text-muted-foreground">
              Night Owl, Iron Foot, Century Club. {badges.filter((b) => b.unlocked).length} of {badges.length} unlocked
              by the average member.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Refer & Earn</h3>
            <p className="font-display text-3xl">Bring your squad</p>
            <p className="text-sm text-muted-foreground">
              You both get ₹200 credit when a friend books their first hour. No cap on referrals.
            </p>
          </div>
        </section>

        {/* membership teaser */}
        <section className="pb-24">
          <div className="flex items-end justify-between mb-6">
            <h2 className="font-display text-3xl">Memberships</h2>
            <Link to="/membership" className="text-xs font-bold uppercase tracking-widest text-primary">
              Compare plans →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {memberships.map((m) => (
              <div
                key={m.name}
                className={`p-6 rounded-2xl ring-1 ${
                  m.featured ? "ring-primary bg-primary/5" : "ring-border bg-card"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-xl">{m.name}</span>
                  <span className="font-mono text-sm text-muted-foreground">
                    {m.price === 0 ? "Free" : `${formatINR(m.price)}/mo`}
                  </span>
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {m.perks.slice(0, 3).map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-4 items-center justify-between text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} The Arena</span>
          <span>Built for game-center owners who want their floor full.</span>
        </div>
      </footer>
    </div>
  );
}
