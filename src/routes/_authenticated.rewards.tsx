import { createFileRoute } from "@tanstack/react-router";
import { me, badges, leaderboard } from "@/lib/mock/data";

export const Route = createFileRoute("/_authenticated/rewards")({
  head: () => ({ meta: [{ title: "Rewards — The Arena" }] }),
  component: RewardsPage,
});

function RewardsPage() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <main className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight">Your rewards</h1>
          <p className="text-muted-foreground mt-2">
            Points, badges, streaks, and your referral code — all in one place.
          </p>
        </div>
        <div className="bg-card ring-1 ring-border rounded-2xl px-5 py-3 flex items-center gap-6">
          <Stat label="Points" value={me.points.toLocaleString()} tone="primary" />
          <Stat label="Streak" value={`${me.streakDays}d 🔥`} />
          <Stat label="Rank" value={`#${me.rank}`} tone="accent" />
        </div>
      </header>

      {/* streak */}
      <section className="bg-card ring-1 ring-border rounded-3xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">7-day streak</h2>
          <span className="text-xs text-primary font-bold">+50 bonus pts at day 10</span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d, i) => {
            const filled = i < me.streakDays;
            return (
              <div
                key={i}
                className={`aspect-square rounded-xl grid place-items-center font-display text-lg ${
                  filled
                    ? "bg-primary/20 ring-1 ring-primary/40 text-primary"
                    : "bg-background ring-1 ring-border text-muted-foreground"
                }`}
              >
                {d}
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* badges */}
        <section className="lg:col-span-2 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {badges.map((b) => (
              <div
                key={b.id}
                className={`rounded-2xl p-5 ring-1 ${
                  b.unlocked
                    ? "bg-card ring-border"
                    : "bg-background ring-border/50 opacity-50"
                }`}
              >
                <div
                  className={`size-12 rounded-xl grid place-items-center font-display text-xl mb-3 ${
                    b.unlocked ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"
                  }`}
                >
                  {b.unlocked ? "★" : "🔒"}
                </div>
                <div className="font-semibold text-sm">{b.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{b.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* referral + leaderboard */}
        <aside className="space-y-6">
          <div className="bg-primary/5 ring-1 ring-primary/30 rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-xl">Refer & earn</h3>
            <p className="text-sm text-muted-foreground">
              You both get <span className="text-primary font-bold">₹200 credit</span> when your friend books their first
              hour.
            </p>
            <div className="flex gap-2">
              <div className="bg-background px-4 py-2 rounded-xl ring-1 ring-border text-xs font-mono text-muted-foreground flex-1 flex items-center">
                {me.referralCode}
              </div>
              <button
                onClick={() => navigator.clipboard?.writeText(me.referralCode)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="bg-card ring-1 ring-border rounded-2xl overflow-hidden">
            <div className="p-4 text-xs font-bold uppercase tracking-widest text-accent border-b border-border">
              Leaderboard
            </div>
            {leaderboard.slice(0, 5).map((p) => (
              <div key={p.rank} className="p-4 flex items-center justify-between text-xs border-b border-border last:border-0">
                <span className="flex items-center gap-3">
                  <span className="font-mono text-muted-foreground w-6">{p.rank}</span>
                  <span className="font-bold">{p.name}</span>
                </span>
                <span className="font-mono text-muted-foreground">{p.points.toLocaleString()}</span>
              </div>
            ))}
            <div className="p-4 flex items-center justify-between text-xs bg-primary/10">
              <span className="flex items-center gap-3">
                <span className="font-mono text-primary w-6">{me.rank}</span>
                <span className="font-bold text-primary">{me.name} (you)</span>
              </span>
              <span className="font-mono font-bold text-primary">{me.points.toLocaleString()}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "primary" | "accent" }) {
  return (
    <div>
      <div className="text-[10px] font-mono uppercase text-muted-foreground">{label}</div>
      <div
        className={`text-sm font-bold ${
          tone === "primary" ? "text-primary" : tone === "accent" ? "text-accent" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}
