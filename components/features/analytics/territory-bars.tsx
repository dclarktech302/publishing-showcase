import type { TerritoryShare } from "@/lib/types";

export function TerritoryBars({ territories }: { territories: TerritoryShare[] }) {
  return (
    <ul className="flex flex-col gap-3.5">
      {territories.map((territory) => (
        <li key={territory.countryCode} className="flex items-center gap-3">
          <span className="w-28 shrink-0 truncate text-sm text-foreground">
            {territory.country}
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-[width]"
              style={{ width: `${territory.percentage}%` }}
            />
          </div>
          <span className="w-10 shrink-0 text-right text-sm font-medium text-foreground">
            {territory.percentage}%
          </span>
        </li>
      ))}
    </ul>
  );
}
