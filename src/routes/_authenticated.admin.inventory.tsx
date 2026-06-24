import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  inventory as seedInventory,
  CATEGORY_LABEL,
  posRevenueToday,
  type InventoryItem,
  type InventoryCategory,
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

export const Route = createFileRoute("/_authenticated/admin/inventory")({
  head: () => ({ meta: [{ title: "Inventory — Admin" }] }),
  component: AdminInventory,
});

function AdminInventory() {
  const [items, setItems] = useState<InventoryItem[]>(seedInventory);
  const [filter, setFilter] = useState<"all" | InventoryCategory>("all");
  const [q, setQ] = useState("");
  const [addOpen, setAddOpen] = useState(false);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter(
      (i) =>
        (filter === "all" || i.category === filter) &&
        (!needle || i.name.toLowerCase().includes(needle) || i.sku.toLowerCase().includes(needle)),
    );
  }, [items, filter, q]);

  const inStock = items.filter((i) => i.stock > 0).length;
  const lowStock = items.filter((i) => i.stock > 0 && i.stock <= i.lowStockAt).length;
  const outStock = items.filter((i) => i.stock === 0).length;

  function adjust(id: string, delta: number) {
    setItems((arr) =>
      arr.map((i) => (i.id === id ? { ...i, stock: Math.max(0, i.stock + delta) } : i)),
    );
  }

  function restock(id: string) {
    setItems((arr) => arr.map((i) => (i.id === id ? { ...i, stock: i.stock + 24 } : i)));
    toast.success("Restocked +24 units");
  }

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Inventory</h1>
          <p className="text-muted-foreground mt-1">Snacks, drinks & accessories sold at the counter.</p>
        </div>
        <Dialog open={addOpen} onOpenChange={setAddOpen}>
          <DialogTrigger asChild>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest">
              + Add item
            </button>
          </DialogTrigger>
          <AddItemDialog
            onClose={() => setAddOpen(false)}
            onSubmit={(item) => {
              setItems((arr) => [item, ...arr]);
              setAddOpen(false);
              toast.success(`Added ${item.name}`);
            }}
          />
        </Dialog>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Kpi label="In stock" value={`${inStock}`} />
        <Kpi label="Low stock" value={`${lowStock}`} accent="amber" />
        <Kpi label="Out of stock" value={`${outStock}`} accent="red" />
        <Kpi label="POS revenue today" value={formatINR(posRevenueToday())} accent="primary" />
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        {(["all", "snacks", "drinks", "accessories"] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full ring-1 transition-colors ${
              filter === c
                ? "bg-primary text-primary-foreground ring-primary"
                : "bg-card text-muted-foreground ring-border hover:ring-primary/40"
            }`}
          >
            {c === "all" ? "All" : CATEGORY_LABEL[c]}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or SKU"
          className="ml-auto bg-card ring-1 ring-border rounded-full px-4 py-1.5 text-xs w-60 focus:ring-primary outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((i) => {
          const tone =
            i.stock === 0
              ? "ring-destructive/30 bg-destructive/5"
              : i.stock <= i.lowStockAt
                ? "ring-accent/30 bg-accent/5"
                : "ring-border bg-card";
          return (
            <div key={i.id} className={`p-4 rounded-2xl ring-1 ${tone} flex items-center gap-4`}>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{i.name}</div>
                <div className="text-[10px] font-mono uppercase text-muted-foreground">
                  {i.sku} · {CATEGORY_LABEL[i.category]}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-lg text-primary">{formatINR(i.price)}</div>
                <div className="text-[10px] uppercase text-muted-foreground">/ unit</div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => adjust(i.id, -1)}
                  className="size-7 rounded-md bg-background ring-1 ring-border text-sm hover:ring-primary/40"
                >
                  −
                </button>
                <span className="font-mono font-bold w-10 text-center">{i.stock}</span>
                <button
                  onClick={() => adjust(i.id, +1)}
                  className="size-7 rounded-md bg-background ring-1 ring-border text-sm hover:ring-primary/40"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => restock(i.id)}
                className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-background ring-1 ring-border hover:ring-primary/40"
              >
                Restock
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "primary" | "amber" | "red";
}) {
  const tone =
    accent === "primary"
      ? "ring-primary/40 bg-primary/5 text-primary"
      : accent === "amber"
        ? "ring-accent/40 bg-accent/5 text-accent"
        : accent === "red"
          ? "ring-destructive/40 bg-destructive/5 text-destructive"
          : "ring-border bg-card";
  return (
    <div className={`p-4 rounded-2xl ring-1 ${tone}`}>
      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-2xl">{value}</div>
    </div>
  );
}

function AddItemDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (item: InventoryItem) => void;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<InventoryCategory>("snacks");
  const [price, setPrice] = useState(20);
  const [stock, setStock] = useState(20);
  const [sku, setSku] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    onSubmit({
      id: `i-${Date.now()}`,
      name: name.trim(),
      category,
      price: Number(price),
      stock: Number(stock),
      lowStockAt: Math.max(3, Math.round(Number(stock) * 0.25)),
      sku: sku.trim() || name.slice(0, 4).toUpperCase(),
    });
  }

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">Add inventory item</DialogTitle>
      </DialogHeader>
      <form onSubmit={submit} className="space-y-4">
        <label className="block space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as InventoryCategory)}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            >
              {(Object.keys(CATEGORY_LABEL) as InventoryCategory[]).map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABEL[c]}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">SKU</span>
            <input
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="auto"
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm font-mono"
            />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Price (₹)</span>
            <input
              type="number"
              min={1}
              value={price}
              onChange={(e) => setPrice(+e.target.value)}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Opening stock</span>
            <input
              type="number"
              min={0}
              value={stock}
              onChange={(e) => setStock(+e.target.value)}
              className="w-full bg-background ring-1 ring-border rounded-lg px-3 py-2 text-sm"
            />
          </label>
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
            Add to inventory
          </button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
