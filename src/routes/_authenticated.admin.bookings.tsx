import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  adminBookingsFeed,
  resources,
  PAYMENT_LABEL,
  type AdminBookingRow,
  type PaymentMode,
} from "@/lib/mock/data";
import { formatINR } from "@/lib/format";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/_authenticated/admin/bookings")({
  head: () => ({ meta: [{ title: "Bookings — Admin" }] }),
  component: AdminBookings,
});

type FilterTab = "all" | "online" | "walk-in" | "pending";

function AdminBookings() {
  const [feed, setFeed] = useState<AdminBookingRow[]>(adminBookingsFeed);
  const [tab, setTab] = useState<FilterTab>("all");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    if (tab === "all") return feed;
    if (tab === "pending") return feed.filter((b) => b.status === "pending");
    return feed.filter((b) => b.source === tab);
  }, [feed, tab]);

  function addWalkIn(row: AdminBookingRow) {
    setFeed((f) => [row, ...f]);
    toast.success(`Walk-in booked · ${row.customer}`, {
      description: `${row.resource} · ${row.time} · ${formatINR(row.total)}`,
    });
  }

  function updateStatus(id: string, status: AdminBookingRow["status"]) {
    setFeed((f) => f.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  function markPaid(id: string) {
    setFeed((f) => f.map((b) => (b.id === id && b.paymentMode === "pay_later" ? { ...b, paymentMode: "cash" } : b)));
    toast.success("Marked as paid");
  }

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Bookings</h1>
          <p className="text-muted-foreground mt-1">Confirm, cancel, or log a walk-in.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">
              + Walk-in
            </button>
          </DialogTrigger>
          <WalkInDialog
            onClose={() => setOpen(false)}
            onSubmit={(row) => {
              addWalkIn(row);
              setOpen(false);
            }}
          />
        </Dialog>
      </header>

      <div className="flex flex-wrap gap-2">
        {(["all", "online", "walk-in", "pending"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full ring-1 transition-colors ${
              tab === t
                ? "bg-primary text-primary-foreground ring-primary"
                : "bg-card text-muted-foreground ring-border hover:ring-primary/40"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-card ring-1 ring-border rounded-2xl divide-y divide-border">
        {filtered.length === 0 && (
          <div className="p-6 text-sm text-muted-foreground">No bookings in this tab.</div>
        )}
        {filtered.map((b) => (
          <div key={b.id} className="p-4 flex flex-wrap items-center gap-3">
            <div className="flex-1 min-w-[160px]">
              <div className="font-semibold flex items-center gap-2">
                {b.customer}
                <span
                  className={`text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ${
                    b.source === "walk-in"
                      ? "bg-accent/10 text-accent ring-1 ring-accent/30"
                      : "bg-background ring-1 ring-border text-muted-foreground"
                  }`}
                >
                  {b.source}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {b.resource}
                {b.phone ? ` · ${b.phone}` : ""}
              </div>
            </div>
            <div className="text-sm font-mono">{b.time}</div>
            <div className="text-xs text-muted-foreground w-20">{PAYMENT_LABEL[b.paymentMode]}</div>
            <div className="font-mono font-bold text-primary w-20 text-right">{formatINR(b.total)}</div>
            <span
              className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                b.status === "confirmed"
                  ? "bg-primary/10 text-primary ring-1 ring-primary/30"
                  : b.status === "pending"
                    ? "bg-accent/10 text-accent ring-1 ring-accent/30"
                    : "bg-destructive/10 text-destructive ring-1 ring-destructive/30"
              }`}
            >
              {b.status}
            </span>
            <div className="flex gap-2">
              {b.status === "pending" && (
                <button
                  onClick={() => updateStatus(b.id, "confirmed")}
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40"
                >
                  Confirm
                </button>
              )}
              {b.paymentMode === "pay_later" && (
                <button
                  onClick={() => markPaid(b.id)}
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40"
                >
                  Mark paid
                </button>
              )}
              <button
                onClick={() => toast.message("Receipt sent to printer (demo)")}
                className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-accent/40"
              >
                Receipt
              </button>
              {b.status !== "cancelled" && (
                <button
                  onClick={() => updateStatus(b.id, "cancelled")}
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-destructive/40 hover:text-destructive"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function WalkInDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (row: AdminBookingRow) => void;
}) {
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [resourceId, setResourceId] = useState(resources[0].id);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [start, setStart] = useState("19:00");
  const [duration, setDuration] = useState(60);
  const [mode, setMode] = useState<PaymentMode>("cash");

  const resource = resources.find((r) => r.id === resourceId)!;
  const total = (resource.hourlyRate * duration) / 60;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const d = new Date(`${date}T${start}`);
    const timeLabel = `${d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" })} ${start}`;
    onSubmit({
      id: `wi-${Date.now()}`,
      customer: customer.trim() || "Guest",
      phone: phone.trim() || undefined,
      resource: resource.name,
      time: timeLabel,
      status: "confirmed",
      source: "walk-in",
      paymentMode: mode,
      total: Math.round(total),
    });
  }

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">New walk-in booking</DialogTitle>
      </DialogHeader>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Customer">
            <input
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              placeholder="Guest"
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </Field>
          <Field label="Phone (optional)">
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              placeholder="98XX-XXXXXX"
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </Field>
        </div>
        <Field label="Resource">
          <select
            value={resourceId}
            onChange={(e) => setResourceId(e.target.value)}
            className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
          >
            {resources.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({formatINR(r.hourlyRate)}/hr)
              </option>
            ))}
          </select>
        </Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Date">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </Field>
          <Field label="Start">
            <input
              type="time"
              value={start}
              step={900}
              onChange={(e) => setStart(e.target.value)}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </Field>
          <Field label={`Mins · ${duration}`}>
            <input
              type="range"
              min={15}
              max={180}
              step={15}
              value={duration}
              onChange={(e) => setDuration(+e.target.value)}
              className="w-full accent-primary"
            />
          </Field>
        </div>
        <Field label="Payment mode">
          <div className="grid grid-cols-4 gap-2">
            {(Object.keys(PAYMENT_LABEL) as PaymentMode[]).map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setMode(m)}
                className={`text-[10px] font-bold uppercase tracking-widest py-2 rounded-lg ring-1 ${
                  mode === m
                    ? "bg-primary text-primary-foreground ring-primary"
                    : "bg-background ring-border text-muted-foreground hover:ring-primary/40"
                }`}
              >
                {PAYMENT_LABEL[m]}
              </button>
            ))}
          </div>
        </Field>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Total</span>
          <span className="font-display text-2xl text-primary">{formatINR(total)}</span>
        </div>
        <DialogFooter>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted-foreground"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest"
          >
            Confirm booking
          </button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1">
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
