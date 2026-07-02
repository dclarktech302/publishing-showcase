import type { RoyaltyParticipant, RoyaltyRole } from "@/lib/types";
import { cn } from "@/lib/utils";

const ROLE_STYLES: Record<RoyaltyRole, { bar: string; dot: string }> = {
  "primary artist": { bar: "bg-primary", dot: "bg-primary" },
  producer: { bar: "bg-primary/45", dot: "bg-primary/45" },
  "featured artist": { bar: "bg-foreground/35", dot: "bg-foreground/35" },
  songwriter: { bar: "bg-warning", dot: "bg-warning" },
  label: { bar: "bg-muted-foreground/30", dot: "bg-muted-foreground/30" },
};

export function SplitBar({ participants }: { participants: RoyaltyParticipant[] }) {
  return (
    <div>
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
        {participants.map((participant) => (
          <div
            key={participant.id}
            style={{ width: `${participant.percentage}%` }}
            className={cn("h-full", ROLE_STYLES[participant.role].bar)}
            title={`${participant.name} — ${participant.percentage}%`}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
        {participants.map((participant) => (
          <li key={participant.id} className="flex items-center gap-1.5 text-sm">
            <span
              className={cn("size-2 shrink-0 rounded-full", ROLE_STYLES[participant.role].dot)}
            />
            <span className="text-foreground">{participant.name}</span>
            <span className="text-muted-foreground">
              {participant.role !== "primary artist" && participant.role !== "label"
                ? `(${participant.role})`
                : null}
            </span>
            <span className="font-medium text-foreground">{participant.percentage}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
