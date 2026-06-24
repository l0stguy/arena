import { createFileRoute } from "@tanstack/react-router";
import { TopNav } from "@/components/topnav";
import { leaderboard } from "@/lib/mock/data";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboard — The Arena" },
      { name: "description", content: "Top players this season across turf, snooker and PS5." },
      { property: "og:title", content: "Leaderboard — The Arena" },
      { property: "og:description", content: "See who's running the floor this season." },
    ],
  }),
  component: LeaderboardPage,
});

function LeaderboardPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <main className="max-w-3xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight">Leaderboard</h1>
          <p className="text-muted-foreground mt-2">
            Points are awarded on every booking. Pro & Squad members earn multipliers.
          </p>
        </header>
        <div className="bg-card ring-1 ring-border rounded-2xl overflow-hidden">
          {leaderboard.map((p) => (
            <div
              key={p.rank}
              className={`p-4 flex items-center justify-between text-sm border-b border-border last:border-0 ${
                p.isMe ? "bg-primary/10" : ""
              }`}
            >
              <span className="flex items-center gap-4">
                <span
                  className={`font-mono w-8 ${
                    p.rank === 1 ? "text-primary text-lg" : "text-muted-foreground"
                  }`}
                >
                  {String(p.rank).padStart(2, "0")}
                </span>
                <span className={`font-bold ${p.isMe ? "text-primary" : ""}`}>{p.name}</span>
              </span>
              <span className="font-mono font-bold">{p.points.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
