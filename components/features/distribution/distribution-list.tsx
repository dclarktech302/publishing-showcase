"use client";

import { useMemo, useState } from "react";

import { FadeIn } from "@/components/features/fade-in";
import { ReleaseDistributionCard } from "@/components/features/distribution/release-distribution-card";
import { cn } from "@/lib/utils";
import type { DistributionState, DistributionRecord, Release } from "@/lib/types";

export interface DistributionRow {
  release: Release;
  record: DistributionRecord;
  artistNames: string;
}

const FILTERS: { label: string; value: DistributionState | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Live", value: "live" },
  { label: "Processing", value: "processing" },
  { label: "Pending", value: "pending" },
];

export function DistributionList({ rows }: { rows: DistributionRow[] }) {
  const [filter, setFilter] = useState<DistributionState | "all">("all");

  const filteredRows = useMemo(() => {
    if (filter === "all") return rows;
    return rows.filter((row) => row.record.overallStatus === filter);
  }, [rows, filter]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((item) => {
          const count =
            item.value === "all"
              ? rows.length
              : rows.filter((row) => row.record.overallStatus === item.value).length;
          const isActive = filter === item.value;
          return (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "ml-1.5",
                  isActive ? "text-primary-foreground/70" : "text-muted-foreground/70",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-4">
        {filteredRows.map((row, index) => (
          <FadeIn key={row.release.id} index={index}>
            <ReleaseDistributionCard
              release={row.release}
              record={row.record}
              artistNames={row.artistNames}
            />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
