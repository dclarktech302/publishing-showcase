import type { Metadata } from "next";
import { Headphones, TrendingUp, DollarSign, Globe2 } from "lucide-react";

import { PageHeader } from "@/components/features/page-header";
import { MetricCard } from "@/components/features/dashboard/metric-card";
import { FadeIn } from "@/components/features/fade-in";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StreamsChart } from "@/components/features/analytics/streams-chart";
import { RevenueChart } from "@/components/features/analytics/revenue-chart";
import { TerritoryBars } from "@/components/features/analytics/territory-bars";
import { TopTracksTable, type TopTrackRow } from "@/components/features/analytics/top-tracks-table";
import {
  getMonthlyStreams,
  getTerritories,
  getTopTracks,
  getLatestMonth,
  getMonthOverMonthGrowth,
  getTotalStreamsLifetime,
} from "@/lib/data/analytics";
import { getReleaseById, getReleaseArtistNames } from "@/lib/data/releases";
import { formatCompactNumber, formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Analytics — Fieldnote Records",
};

export default function AnalyticsPage() {
  const monthlyStreams = getMonthlyStreams();
  const territories = getTerritories();
  const latestMonth = getLatestMonth();
  const growth = getMonthOverMonthGrowth();
  const lifetimeStreams = getTotalStreamsLifetime();

  const topTracks: TopTrackRow[] = getTopTracks().map((track, index) => {
    const release = getReleaseById(track.releaseId);
    return {
      rank: index + 1,
      trackTitle: track.trackTitle,
      artistNames: release ? getReleaseArtistNames(release) : "Unknown Artist",
      streams: track.streams,
      revenue: track.revenue,
    };
  });

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Streaming performance across the catalog — trend, territory, and what's actually driving revenue."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FadeIn index={0}>
          <MetricCard
            label="Streams, Last Month"
            value={formatCompactNumber(latestMonth.streams)}
            sublabel={`${growth >= 0 ? "+" : ""}${growth}% vs prior month`}
            icon={Headphones}
          />
        </FadeIn>
        <FadeIn index={1}>
          <MetricCard
            label="Revenue, Last Month"
            value={formatCurrency(latestMonth.revenue)}
            sublabel="across all DSPs"
            icon={DollarSign}
            tone="secondary"
          />
        </FadeIn>
        <FadeIn index={2}>
          <MetricCard
            label="Streams, Trailing 12mo"
            value={formatCompactNumber(lifetimeStreams)}
            sublabel="catalog-wide"
            icon={TrendingUp}
          />
        </FadeIn>
        <FadeIn index={3}>
          <MetricCard
            label="Top Territory"
            value={territories[0].country}
            sublabel={`${territories[0].percentage}% of streams`}
            icon={Globe2}
          />
        </FadeIn>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FadeIn index={0}>
          <Card>
            <CardHeader>
              <CardTitle>Monthly Streams</CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <StreamsChart data={monthlyStreams} />
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn index={1}>
          <Card>
            <CardHeader>
              <CardTitle>Monthly Revenue</CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <RevenueChart data={monthlyStreams} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FadeIn index={0}>
          <Card>
            <CardHeader>
              <CardTitle>Top Territories</CardTitle>
            </CardHeader>
            <CardContent className="pb-6">
              <TerritoryBars territories={territories} />
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn index={1}>
          <Card>
            <CardHeader>
              <CardTitle>Top Tracks</CardTitle>
            </CardHeader>
            <CardContent className="pb-2">
              <TopTracksTable rows={topTracks} />
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
