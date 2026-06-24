import { createFileRoute, Link } from "@tanstack/react-router";
import { me } from "@/lib/mock/data";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({ meta: [{ title: "Account — The Arena" }] }),
  component: AccountPage,
});

function AccountPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10 space-y-8">
      <header>
        <h1 className="text-3xl md:text-4xl font-display font-semibold tracking-tight">Account</h1>
        <p className="text-muted-foreground mt-2">Profile, membership, and a quick door into the back office.</p>
      </header>

      <section className="bg-card ring-1 ring-border rounded-3xl p-6 flex items-center gap-5">
        <div className="size-16 rounded-2xl bg-primary grid place-items-center font-display text-2xl text-primary-foreground">
          {me.initials}
        </div>
        <div>
          <div className="font-display text-xl">{me.name}</div>
          <div className="text-xs text-muted-foreground">@{me.handle} · Level {me.level}</div>
        </div>
        <div className="ml-auto text-right">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Membership</div>
          <div className="text-sm font-bold text-primary">{me.membership}</div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link to="/bookings" className="bg-card ring-1 ring-border rounded-2xl p-5 hover:ring-primary/40">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Bookings</div>
          <div className="font-display text-2xl mt-2">Manage →</div>
        </Link>
        <Link to="/rewards" className="bg-card ring-1 ring-border rounded-2xl p-5 hover:ring-primary/40">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Rewards</div>
          <div className="font-display text-2xl mt-2">Points & badges →</div>
        </Link>
        <Link to="/membership" className="bg-card ring-1 ring-border rounded-2xl p-5 hover:ring-primary/40">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Plan</div>
          <div className="font-display text-2xl mt-2">Change plan →</div>
        </Link>
        <Link to="/admin" className="bg-primary/10 ring-1 ring-primary/30 rounded-2xl p-5 hover:ring-primary/60">
          <div className="text-xs uppercase tracking-widest text-primary">Staff</div>
          <div className="font-display text-2xl mt-2 text-primary">Owner dashboard →</div>
        </Link>
      </section>

      <button className="text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-destructive">
        Sign out
      </button>
    </main>
  );
}
