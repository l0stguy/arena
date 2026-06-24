import { createFileRoute } from "@tanstack/react-router";
import { staffList } from "@/lib/mock/data";

export const Route = createFileRoute("/_authenticated/admin/staff")({
  head: () => ({ meta: [{ title: "Staff — Admin" }] }),
  component: AdminStaff,
});

function AdminStaff() {
  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Staff & roles</h1>
          <p className="text-muted-foreground mt-1">Super-admin only. Add staff or grant admin access.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">
          + Invite
        </button>
      </header>
      <div className="bg-card ring-1 ring-border rounded-2xl divide-y divide-border">
        {staffList.map((s) => (
          <div key={s.email} className="p-4 flex items-center gap-4">
            <div className="size-10 rounded-xl bg-background ring-1 ring-border grid place-items-center font-bold text-xs text-accent">
              {s.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className="flex-1">
              <div className="font-semibold">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.email}</div>
            </div>
            <select
              defaultValue={s.role}
              className="bg-background ring-1 ring-border rounded-lg px-2 py-1.5 text-xs font-bold uppercase tracking-widest"
            >
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
              <option value="super_admin">Super admin</option>
            </select>
            <button className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-destructive/40 hover:text-destructive">
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
