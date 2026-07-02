import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PlatformChip } from "@/components/features/distribution/platform-chip";
import { getDeliveryProgress } from "@/lib/data/distribution";
import { formatDate } from "@/lib/format";
import type { DistributionRecord, DistributionState, Release } from "@/lib/types";

const STATUS_BADGE: Record<DistributionState, React.ComponentProps<typeof Badge>["variant"]> = {
  live: "secondary",
  processing: "default",
  delivered: "default",
  pending: "warning",
};

export function ReleaseDistributionCard({
  release,
  record,
  artistNames,
}: {
  release: Release;
  record: DistributionRecord;
  artistNames: string;
}) {
  const progress = getDeliveryProgress(record);

  return (
    <Card>
      <CardContent className="py-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="font-serif text-lg text-foreground">{release.title}</h3>
              <Badge variant="muted" className="uppercase">
                {release.type}
              </Badge>
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {artistNames} · {formatDate(release.releaseDate)}
            </p>
          </div>
          <Badge variant={STATUS_BADGE[record.overallStatus]} className="capitalize">
            {record.overallStatus}
          </Badge>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Progress value={progress} className="flex-1" />
          <span className="w-10 shrink-0 text-right text-sm font-medium text-foreground">
            {progress}%
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {record.deliveries.map((delivery) => (
            <PlatformChip
              key={delivery.platform}
              platform={delivery.platform}
              status={delivery.status}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
