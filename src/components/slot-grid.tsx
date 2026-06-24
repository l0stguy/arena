import { useState } from "react";
import { hours, resources, slots, type Resource } from "@/lib/mock/data";
import { cn } from "@/lib/utils";

type Props = {
  filter?: "all" | Resource["type"];
  onSelect?: (sel: { resource: Resource; hour: number } | null) => void;
};

export function SlotGrid({ filter = "all", onSelect }: Props) {
  const [selected, setSelected] = useState<{ resourceId: string; hour: number } | null>(null);
  const shown = filter === "all" ? resources : resources.filter((r) => r.type === filter);

  function pick(resource: Resource, hour: number, status: string) {
    if (status !== "available") return;
    const next = { resourceId: resource.id, hour };
    setSelected(next);
    onSelect?.({ resource, hour });
  }

  return (
    <div className="space-y-4">
      {/* header */}
      <div className="grid grid-cols-[140px_repeat(8,1fr)] gap-2 text-center">
        <div />
        {hours.map((h) => (
          <div
            key={h}
            className={cn(
              "text-[10px] font-bold uppercase tracking-tighter",
              h === 21 ? "text-primary font-display" : "text-muted-foreground",
            )}
          >
            {String(h).padStart(2, "0")}:00
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {shown.map((r) => (
          <div key={r.id} className="grid grid-cols-[140px_repeat(8,1fr)] gap-2">
            <div className="flex flex-col justify-center">
              <span className="text-sm font-semibold">{r.name}</span>
              <span className="text-[10px] text-muted-foreground">{r.subtitle}</span>
            </div>
            {hours.map((h) => {
              const s = slots.find((x) => x.resourceId === r.id && x.hour === h)!;
              const isSelected = selected?.resourceId === r.id && selected?.hour === h;
              return (
                <button
                  key={h}
                  onClick={() => pick(r, h, s.status)}
                  className={cn(
                    "h-12 rounded-md ring-1 transition-all text-[10px] font-bold",
                    s.status === "closed" && "bg-card ring-border opacity-40 cursor-not-allowed",
                    s.status === "booked" &&
                      "bg-primary/20 ring-primary/40 text-primary cursor-not-allowed",
                    s.status === "mine" &&
                      "bg-accent/20 ring-accent/40 text-accent cursor-not-allowed",
                    s.status === "available" &&
                      !isSelected &&
                      "bg-background ring-border hover:ring-primary cursor-pointer",
                    isSelected && "bg-primary text-primary-foreground ring-primary",
                  )}
                >
                  {s.status === "booked" && "BOOKED"}
                  {s.status === "mine" && "YOURS"}
                  {s.status === "available" && (isSelected ? "SELECTED" : "")}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-wider text-muted-foreground pt-2">
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm ring-1 ring-border bg-background" /> Available
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-primary/30 ring-1 ring-primary/50" /> Booked
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-accent/30 ring-1 ring-accent/50" /> Yours
        </span>
        <span className="flex items-center gap-2">
          <span className="size-3 rounded-sm bg-card opacity-40" /> Closed
        </span>
      </div>
    </div>
  );
}
