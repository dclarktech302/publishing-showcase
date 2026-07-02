import type { MonthlyStreamPoint, TerritoryShare, TopTrack } from "@/lib/types";

const monthlyStreams: MonthlyStreamPoint[] = [
  { month: "2025-07", streams: 701400, revenue: 2730 },
  { month: "2025-08", streams: 742000, revenue: 2890 },
  { month: "2025-09", streams: 781000, revenue: 3050 },
  { month: "2025-10", streams: 823500, revenue: 3210 },
  { month: "2025-11", streams: 869000, revenue: 3395 },
  { month: "2025-12", streams: 1102400, revenue: 4410 },
  { month: "2026-01", streams: 1041800, revenue: 4120 },
  { month: "2026-02", streams: 1088300, revenue: 4300 },
  { month: "2026-03", streams: 1145700, revenue: 4540 },
  { month: "2026-04", streams: 1214900, revenue: 4830 },
  { month: "2026-05", streams: 1312600, revenue: 5240 },
  { month: "2026-06", streams: 1418300, revenue: 5690 },
];

const territories: TerritoryShare[] = [
  { country: "United States", countryCode: "US", streams: 482200, percentage: 34 },
  { country: "United Kingdom", countryCode: "GB", streams: 198600, percentage: 14 },
  { country: "Germany", countryCode: "DE", streams: 127600, percentage: 9 },
  { country: "Canada", countryCode: "CA", streams: 113500, percentage: 8 },
  { country: "Australia", countryCode: "AU", streams: 85100, percentage: 6 },
  { country: "Brazil", countryCode: "BR", streams: 70900, percentage: 5 },
  { country: "Mexico", countryCode: "MX", streams: 56700, percentage: 4 },
  { country: "France", countryCode: "FR", streams: 56700, percentage: 4 },
  { country: "Netherlands", countryCode: "NL", streams: 42500, percentage: 3 },
  { country: "Rest of World", countryCode: "--", streams: 184500, percentage: 13 },
];

const topTracks: TopTrack[] = [
  { releaseId: "rel-low-light", trackTitle: "Low Light", streams: 412300, revenue: 1608 },
  { releaseId: "rel-halogen", trackTitle: "Halogen", streams: 298500, revenue: 1165 },
  { releaseId: "rel-ember-iowa", trackTitle: "Ember, Iowa", streams: 276900, revenue: 1080 },
  { releaseId: "rel-undertow", trackTitle: "Undertow", streams: 254100, revenue: 991 },
  { releaseId: "rel-late-harvest", trackTitle: "Late Harvest", streams: 198700, revenue: 776 },
  { releaseId: "rel-half-light", trackTitle: "Half Light", streams: 187300, revenue: 731 },
  { releaseId: "rel-night-swim", trackTitle: "Night Swim", streams: 165400, revenue: 645 },
];

export function getMonthlyStreams(): MonthlyStreamPoint[] {
  return monthlyStreams;
}

export function getTerritories(): TerritoryShare[] {
  return territories;
}

export function getTopTracks(): TopTrack[] {
  return topTracks;
}

export function getLatestMonth(): MonthlyStreamPoint {
  return monthlyStreams[monthlyStreams.length - 1];
}

export function getMonthOverMonthGrowth(): number {
  const last = monthlyStreams[monthlyStreams.length - 1];
  const prior = monthlyStreams[monthlyStreams.length - 2];
  return Math.round(((last.streams - prior.streams) / prior.streams) * 1000) / 10;
}

export function getTotalStreamsLifetime(): number {
  return monthlyStreams.reduce((sum, point) => sum + point.streams, 0);
}

export function getTotalRevenueTrailing12(): number {
  return monthlyStreams.reduce((sum, point) => sum + point.revenue, 0);
}
