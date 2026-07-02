import { Check, CheckCheck, Clock, Circle } from "lucide-react";

import type { DistributionState } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_META: Record<
  DistributionState,
  { icon: typeof Check; classes: string }
> = {
  live: { icon: CheckCheck, classes: "bg-secondary/10 text-secondary" },
  delivered: { icon: Check, classes: "bg-primary/10 text-primary" },
  processing: { icon: Clock, classes: "bg-primary/10 text-primary" },
  pending: { icon: Circle, classes: "bg-muted text-muted-foreground" },
};

export function PlatformChip({
  platform,
  status,
}: {
  platform: string;
  status: DistributionState;
}) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;

  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
        meta.classes,
      )}
    >
      <Icon className="size-3.5 shrink-0" />
      <span className="flex-1 truncate font-medium">{platform}</span>
      <span className="text-xs capitalize opacity-75">{status}</span>
    </div>
  );
}
