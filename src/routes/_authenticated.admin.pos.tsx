import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  inventory,
  inventorySales,
  adminBookingsFeed,
  CATEGORY_LABEL,
  PAYMENT_LABEL,
  type InventoryItem,
  type PaymentMode,
} from "@/lib/mock/data";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/_authenticated/admin/pos")({
  head: () => ({ meta: [{ title: "POS · Counter — Admin" }] }),
  component: PosPage,
});

type CartLine = { item: InventoryItem; qty: number };

function PosPage() {
  const [q, setQ] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [mode, setMode] = useState<PaymentMode>("cash");
  const [bookingId, setBookingId] = useState<string>("");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return inventory.filter(
      (i) => i.stock > 0 && (!needle || i.name.toLowerCase().includes(needle)),
    );
  }, [q]);

  const subtotal = cart.reduce((s, l) => s + l.item.price * l.qty, 0);
  const points = Math.round(subtotal / 10);

  function add(item: InventoryItem) {
    setCart((c) => {
      const found = c.find((l) => l.item.id === item.id);
      if (found) return c.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...c, { item, qty: 1 }];
    });
  }

  function setQty(id: string, qty: number) {
    setCart((c) =>
      qty <= 0 ? c.filter((l) => l.item.id !== id) : c.map((l) => (l.item.id === id ? { ...l, qty } : l)),
    );
  }

  function charge() {
    if (cart.length === 0) return;
    inventorySales.push({
      id: `s-${Date.now()}`,
      items: cart.map((l) => ({ itemId: l.item.id, name: l.item.name, qty: l.qty, price: l.item.price })),
      total: subtotal,
      mode,
      time: `Today ${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`,
      bookingId: bookingId || undefined,
    });
    toast.success(`Charged ${formatINR(subtotal)} · ${PAYMENT_LABEL[mode]}`, {
      description: `${cart.length} item${cart.length > 1 ? "s" : ""} · +${points} loyalty pts`,
    });
    setCart([]);
    setBookingId("");
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-display font-semibold tracking-tight">Counter · POS</h1>
        <p className="text-muted-foreground mt-1">Ring up snacks, drinks & accessories. Attach to a booking to earn loyalty.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        {/* Item grid */}
        <div className="space-y-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search items…"
            className="w-full bg-card ring-1 ring-border rounded-xl px-4 py-3 text-sm focus:ring-primary outline-none"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filtered.map((i) => (
              <button
                key={i.id}
                onClick={() => add(i)}
                className="text-left p-4 rounded-2xl bg-card ring-1 ring-border hover:ring-primary/50 transition-colors"
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  {CATEGORY_LABEL[i.category]}
                </div>
                <div className="font-semibold mt-1 truncate">{i.name}</div>
                <div className="flex items-end justify-between mt-3">
                  <span className="font-display text-lg text-primary">{formatINR(i.price)}</span>
                  <span className="text-[10px] text-muted-foreground">{i.stock} left</span>
                </div>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-sm text-muted-foreground p-6 text-center">No items match.</div>
            )}
          </div>
        </div>

        {/* Cart */}
        <aside className="bg-card ring-1 ring-border rounded-2xl p-5 lg:sticky lg:top-24 lg:self-start space-y-4">
          <h2 className="font-display text-lg">Cart</h2>
          <div className="space-y-2 max-h-72 overflow-y-auto -mx-2 px-2">
            {cart.length === 0 && (
              <div className="text-sm text-muted-foreground py-8 text-center">Tap items to add.</div>
            )}
            {cart.map((l) => (
              <div key={l.item.id} className="flex items-center gap-2 p-2 rounded-lg bg-background ring-1 ring-border">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{l.item.name}</div>
                  <div className="text-[10px] text-muted-foreground">{formatINR(l.item.price)} each</div>
                </div>
                <button onClick={() => setQty(l.item.id, l.qty - 1)} className="size-6 rounded bg-card ring-1 ring-border text-sm">−</button>
                <span className="font-mono w-6 text-center">{l.qty}</span>
                <button onClick={() => setQty(l.item.id, l.qty + 1)} className="size-6 rounded bg-card ring-1 ring-border text-sm">+</button>
                <span className="font-mono font-bold text-primary w-16 text-right text-sm">
                  {formatINR(l.item.price * l.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-border space-y-3">
            <label className="block space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Attach to booking</span>
              <select
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
              >
                <option value="">— None —</option>
                {adminBookingsFeed.map((b) => (
                  <option key={b.id} value={b.id}>
                    #{b.id} · {b.customer} · {b.resource}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Payment</div>
              <div className="grid grid-cols-4 gap-1">
                {(Object.keys(PAYMENT_LABEL) as PaymentMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`text-[10px] font-bold uppercase tracking-widest py-2 rounded-md ring-1 ${
                      mode === m
                        ? "bg-primary text-primary-foreground ring-primary"
                        : "bg-background ring-border text-muted-foreground hover:ring-primary/40"
                    }`}
                  >
                    {PAYMENT_LABEL[m]}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Subtotal</span>
              <span className="font-display text-2xl text-primary">{formatINR(subtotal)}</span>
            </div>
            <button
              disabled={cart.length === 0}
              onClick={charge}
              className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[0.98] transition-transform"
            >
              Charge {formatINR(subtotal)}
            </button>
            <div className="text-[10px] text-muted-foreground text-center">
              Earns +{points} loyalty pts for attached booking.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
