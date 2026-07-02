import type { Metadata } from "next";
import { CheckCheck, Clock, Hourglass, Radio } from "lucide-react";

import { PageHeader } from "@/components/features/page-header";
import { MetricCard } from "@/components/features/dashboard/metric-card";
import { FadeIn } from "@/components/features/fade-in";
import {
  DistributionList,
  type DistributionRow,
} from "@/components/features/distribution/distribution-list";
import { DSP_PLATFORMS, getDistributionRecords } from "@/lib/data/distribution";
import { getReleaseArtistNames, getReleasesSortedByDate } from "@/lib/data/releases";

export const metadata: Metadata = {
  title: "Distribution — Fieldnote Records",
};

export default function DistributionPage() {
  const records = getDistributionRecords();
  const liveCount = records.filter((r) => r.overallStatus === "live").length;
  const processingCount = records.filter((r) => r.overallStatus === "processing").length;
  const pendingCount = records.filter((r) => r.overallStatus === "pending").length;

  const releases = getReleasesSortedByDate();
  const rows: DistributionRow[] = releases
    .map((release) => {
      const record = records.find((r) => r.releaseId === release.id);
      if (!record) return null;
      return {
        release,
        record,
        artistNames: getReleaseArtistNames(release),
      };
    })
    .filter((row): row is DistributionRow => row !== null);

  return (
    <div>
      <PageHeader
        title="Distribution"
        description="Delivery status for every release, across every DSP — pulled straight from the pipeline, not a quarterly recap."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FadeIn index={0}>
          <MetricCard
            label="Live"
            value={String(liveCount)}
            sublabel="fully delivered, streaming now"
            icon={CheckCheck}
            tone="secondary"
          />
        </FadeIn>
        <FadeIn index={1}>
          <MetricCard
            label="Processing"
            value={String(processingCount)}
            sublabel="partially delivered"
            icon={Clock}
          />
        </FadeIn>
        <FadeIn index={2}>
          <MetricCard
            label="Pending"
            value={String(pendingCount)}
            sublabel="submitted, awaiting ingestion"
            icon={Hourglass}
          />
        </FadeIn>
        <FadeIn index={3}>
          <MetricCard
            label="DSPs Covered"
            value={String(DSP_PLATFORMS.length)}
            sublabel="Spotify, Apple Music & more"
            icon={Radio}
          />
        </FadeIn>
      </div>

      <div className="mt-12">
        <h2 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Release Pipeline
        </h2>
        <DistributionList rows={rows} />
      </div>
    </div>
  );
}
