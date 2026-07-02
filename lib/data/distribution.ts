import type { DistributionRecord, DistributionState } from "@/lib/types";

export const DSP_PLATFORMS = [
  "Spotify",
  "Apple Music",
  "Amazon Music",
  "YouTube Music",
  "Tidal",
  "Deezer",
  "SoundCloud",
] as const;

function allLive(deliveredDate: string): DistributionRecord["deliveries"] {
  return DSP_PLATFORMS.map((platform) => ({
    platform,
    status: "live" as DistributionState,
    deliveredDate,
  }));
}

const distributionRecords: DistributionRecord[] = [
  {
    releaseId: "rel-amber-static",
    overallStatus: "live",
    submittedDate: "2025-02-21",
    deliveries: allLive("2025-03-11"),
  },
  {
    releaseId: "rel-low-light",
    overallStatus: "live",
    submittedDate: "2025-08-15",
    deliveries: allLive("2025-09-02"),
  },
  {
    releaseId: "rel-salt-circuit",
    overallStatus: "live",
    submittedDate: "2024-10-18",
    deliveries: allLive("2024-11-05"),
  },
  {
    releaseId: "rel-halogen",
    overallStatus: "processing",
    submittedDate: "2026-06-05",
    deliveries: [
      { platform: "Spotify", status: "live", deliveredDate: "2026-06-27" },
      { platform: "Apple Music", status: "live", deliveredDate: "2026-06-27" },
      { platform: "YouTube Music", status: "live", deliveredDate: "2026-06-28" },
      { platform: "SoundCloud", status: "live", deliveredDate: "2026-06-27" },
      { platform: "Amazon Music", status: "processing", deliveredDate: null },
      { platform: "Tidal", status: "processing", deliveredDate: null },
      { platform: "Deezer", status: "pending", deliveredDate: null },
    ],
  },
  {
    releaseId: "rel-roadside-psalms",
    overallStatus: "live",
    submittedDate: "2024-05-31",
    deliveries: allLive("2024-06-18"),
  },
  {
    releaseId: "rel-late-harvest",
    overallStatus: "live",
    submittedDate: "2025-05-09",
    deliveries: allLive("2025-05-27"),
  },
  {
    releaseId: "rel-cassette-garden",
    overallStatus: "live",
    submittedDate: "2024-12-27",
    deliveries: allLive("2025-01-14"),
  },
  {
    releaseId: "rel-undertow",
    overallStatus: "live",
    submittedDate: "2025-10-24",
    deliveries: allLive("2025-11-11"),
  },
  {
    releaseId: "rel-slow-bloom",
    overallStatus: "live",
    submittedDate: "2025-06-20",
    deliveries: allLive("2025-07-08"),
  },
  {
    releaseId: "rel-half-light",
    overallStatus: "live",
    submittedDate: "2026-03-15",
    deliveries: allLive("2026-04-01"),
  },
  {
    releaseId: "rel-gravel-road",
    overallStatus: "live",
    submittedDate: "2024-09-08",
    deliveries: allLive("2024-09-25"),
  },
  {
    releaseId: "rel-ember-iowa",
    overallStatus: "live",
    submittedDate: "2025-12-19",
    deliveries: allLive("2026-01-06"),
  },
  {
    releaseId: "rel-static-pastoral",
    overallStatus: "live",
    submittedDate: "2025-11-16",
    deliveries: allLive("2025-12-03"),
  },
  {
    releaseId: "rel-night-swim",
    overallStatus: "processing",
    submittedDate: "2026-06-03",
    deliveries: [
      { platform: "Spotify", status: "live", deliveredDate: "2026-06-24" },
      { platform: "Apple Music", status: "live", deliveredDate: "2026-06-24" },
      { platform: "Amazon Music", status: "live", deliveredDate: "2026-06-25" },
      { platform: "SoundCloud", status: "live", deliveredDate: "2026-06-24" },
      { platform: "Tidal", status: "delivered", deliveredDate: "2026-06-25" },
      { platform: "YouTube Music", status: "processing", deliveredDate: null },
      { platform: "Deezer", status: "processing", deliveredDate: null },
    ],
  },
  {
    releaseId: "rel-soft-static",
    overallStatus: "pending",
    submittedDate: "2026-06-20",
    deliveries: DSP_PLATFORMS.map((platform) => ({
      platform,
      status: "pending" as DistributionState,
      deliveredDate: null,
    })),
  },
];

export function getDistributionRecords(): DistributionRecord[] {
  return distributionRecords;
}

export function getDistributionByRelease(releaseId: string): DistributionRecord | undefined {
  return distributionRecords.find((record) => record.releaseId === releaseId);
}

export function getDeliveryProgress(record: DistributionRecord): number {
  const weights: Record<DistributionState, number> = {
    pending: 0,
    processing: 0.5,
    delivered: 0.85,
    live: 1,
  };
  const total = record.deliveries.reduce((sum, d) => sum + weights[d.status], 0);
  return Math.round((total / record.deliveries.length) * 100);
}

export function getReleasesByOverallStatus(status: DistributionState): DistributionRecord[] {
  return distributionRecords.filter((record) => record.overallStatus === status);
}
