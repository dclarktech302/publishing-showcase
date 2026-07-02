import type { Metadata } from "next";
import { Library, TrendingUp, Coins, UploadCloud } from "lucide-react";

import { PageHeader } from "@/components/features/page-header";
import { MetricCard } from "@/components/features/dashboard/metric-card";
import { ActivityFeed } from "@/components/features/dashboard/activity-feed";
import { getRecentActivity } from "@/components/features/dashboard/recent-activity";
import { QuickNav } from "@/components/features/dashboard/quick-nav";
import { FadeIn } from "@/components/features/fade-in";
import { getReleases, getTotalTrackCount } from "@/lib/data/releases";
import { getDistributionRecords } from "@/lib/data/distribution";
import { getLatestMonth } from "@/lib/data/analytics";
import { getPendingPayoutsTotal } from "@/lib/data/royalties";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Dashboard — Fieldnote Records",
};

export default function DashboardPage() {
  const releases = getReleases();
  const totalTracks = getTotalTrackCount();
  const activeReleases = getDistributionRecords().filter(
    (record) => record.overallStatus === "live" || record.overallStatus === "processing",
  ).length;
  const latestMonth = getLatestMonth();
  const pendingPayouts = getPendingPayoutsTotal();
  const activity = getRecentActivity();

  return (
    <div>
      <PageHeader
        title="Overview"
        description="Where the catalog stands today — releases, revenue, and what's moving through the pipeline."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FadeIn index={0}>
          <MetricCard
            label="Active Releases"
            value={String(activeReleases)}
            sublabel={`of ${releases.length} in catalog`}
            icon={UploadCloud}
          />
        </FadeIn>
        <FadeIn index={1}>
          <MetricCard
            label="Monthly Revenue"
            value={formatCurrency(latestMonth.revenue)}
            sublabel="across all DSPs, last closed month"
            icon={TrendingUp}
            tone="secondary"
          />
        </FadeIn>
        <FadeIn index={2}>
          <MetricCard
            label="Pending Payouts"
            value={formatCurrency(pendingPayouts)}
            sublabel="processing + not yet paid"
            icon={Coins}
          />
        </FadeIn>
        <FadeIn index={3}>
          <MetricCard
            label="Catalog Size"
            value={String(releases.length)}
            sublabel={`releases · ${totalTracks} tracks`}
            icon={Library}
          />
        </FadeIn>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Jump to
          </h2>
          <QuickNav />
        </div>
        <div className="lg:col-span-2">
          <ActivityFeed items={activity} />
        </div>
      </div>
    </div>
  );
}
