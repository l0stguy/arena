import { createFileRoute, Outlet, Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { canAccessAdmin, canManageStaff, useRole, ROLE_LABEL } from "@/lib/auth/role";

const links = [
  { to: "/admin", label: "Pulse" },
  { to: "/admin/bookings", label: "Bookings" },
  { to: "/admin/pos", label: "POS · Counter" },
  { to: "/admin/inventory", label: "Inventory" },
  { to: "/admin/resources", label: "Resources" },
  { to: "/admin/coupons", label: "Coupons" },
  { to: "/admin/customers", label: "Customers" },
  { to: "/admin/staff", label: "Staff", superOnly: true },
];

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const role = useRole();
  const navigate = useNavigate();

  const allowed = canAccessAdmin(role);
  const isSuper = canManageStaff(role);
  const onStaff = pathname.startsWith("/admin/staff");

  // Bounce off /admin/staff if user lost super-admin access mid-session.
  useEffect(() => {
    if (allowed && onStaff && !isSuper) {
      navigate({ to: "/admin", replace: true });
    }
  }, [allowed, onStaff, isSuper, navigate]);

  if (!allowed) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <div className="inline-block text-[10px] font-bold uppercase tracking-widest text-destructive bg-destructive/10 ring-1 ring-destructive/30 rounded-full px-3 py-1 mb-4">
          403 · Restricted
        </div>
        <h1 className="text-3xl font-display font-semibold tracking-tight">
          Back office is admin-only
        </h1>
        <p className="text-muted-foreground mt-2">
          You're signed in as <span className="text-foreground font-semibold">{ROLE_LABEL[role]}</span>.
          Switch to an Admin or Super admin role from the top-right menu to manage
          bookings, resources, coupons, customers and staff.
        </p>
        <Link
          to="/"
          className="inline-block mt-6 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8">
      <aside className="lg:sticky lg:top-24 lg:self-start space-y-1">
        <div className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3">
          Back office · {ROLE_LABEL[role]}
        </div>
        {links.map((l) => {
          if (l.superOnly && !isSuper) return null;
          const active = pathname === l.to;
          return (
            <Link
              key={l.to}
              to={l.to}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-card hover:text-foreground"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </aside>
      <div className="min-w-0">
        <Outlet />
      </div>
    </div>
  );
}
