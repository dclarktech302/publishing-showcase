import { UploadCloud, Coins, FileSignature } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/features/fade-in";
import { formatDate } from "@/lib/format";
import type { ActivityItem } from "@/components/features/dashboard/recent-activity";
import { cn } from "@/lib/utils";

const ICONS = {
  delivery: UploadCloud,
  payout: Coins,
  split: FileSignature,
} as const;

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="pb-6">
        <ul className="flex flex-col gap-5">
          {items.map((item, index) => {
            const Icon = ICONS[item.kind];
            return (
              <FadeIn key={item.id} index={index}>
                <li className="flex gap-3.5">
                  <span
                    className={cn(
                      "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                      item.kind === "payout" ? "bg-secondary/10" : "bg-primary/10",
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-3.5",
                        item.kind === "payout" ? "text-secondary" : "text-primary",
                      )}
                    />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-medium text-foreground">
                        {item.title}
                      </p>
                      <time className="shrink-0 text-xs text-muted-foreground">
                        {formatDate(item.date)}
                      </time>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              </FadeIn>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
