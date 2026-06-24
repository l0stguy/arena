import { Link } from "@tanstack/react-router";
import { me } from "@/lib/mock/data";
import { ROLES, ROLE_LABEL, canAccessAdmin, setRole, useRole } from "@/lib/auth/role";

const links = [
  { to: "/book", label: "Booking" },
  { to: "/bookings", label: "My Bookings" },
  { to: "/rewards", label: "Rewards" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/membership", label: "Memberships" },
];

export function TopNav() {
  const role = useRole();
  const isAdmin = canAccessAdmin(role);

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-display text-xl tracking-tight text-primary uppercase">
            The Arena
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="hover:text-primary transition-colors"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="hover:text-primary transition-colors text-primary"
                activeProps={{ className: "text-foreground" }}
              >
                Admin
              </Link>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as (typeof ROLES)[number])}
            title="Demo role switcher"
            className="bg-card ring-1 ring-border rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {ROLE_LABEL[r]}
              </option>
            ))}
          </select>
          <div className="hidden sm:flex items-center gap-2 bg-card px-3 py-1.5 rounded-full ring-1 ring-border">
            <div className="size-3 bg-primary rounded-full animate-pulse" />
            <span className="text-xs font-semibold tracking-wide">
              {me.streakDays} DAY STREAK
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              {me.points.toLocaleString()} PTS
            </span>
            <Link
              to="/account"
              className="size-8 rounded-full bg-card ring-1 ring-border grid place-items-center text-xs font-bold text-accent"
            >
              {me.initials}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
