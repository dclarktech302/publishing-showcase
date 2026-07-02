import type { Payout, PayoutStatus, RoyaltySplit } from "@/lib/types";

const royaltySplits: RoyaltySplit[] = [
  {
    releaseId: "rel-amber-static",
    effectiveDate: "2025-02-01",
    participants: [
      { id: "p-1", name: "Marigold Static", artistId: "art-marigold-static", role: "primary artist", percentage: 78 },
      { id: "p-2", name: "Alden Cho", artistId: null, role: "producer", percentage: 7 },
      { id: "p-3", name: "Fieldnote Records", artistId: null, role: "label", percentage: 15 },
    ],
  },
  {
    releaseId: "rel-low-light",
    effectiveDate: "2025-08-04",
    participants: [
      { id: "p-4", name: "Marigold Static", artistId: "art-marigold-static", role: "primary artist", percentage: 80 },
      { id: "p-5", name: "Fieldnote Records", artistId: null, role: "label", percentage: 20 },
    ],
  },
  {
    releaseId: "rel-salt-circuit",
    effectiveDate: "2024-10-02",
    participants: [
      { id: "p-6", name: "Coral Isn't Real", artistId: "art-coral-isnt-real", role: "primary artist", percentage: 76 },
      { id: "p-7", name: "Priya Ferro", artistId: null, role: "producer", percentage: 9 },
      { id: "p-8", name: "Fieldnote Records", artistId: null, role: "label", percentage: 15 },
    ],
  },
  {
    releaseId: "rel-halogen",
    effectiveDate: "2026-05-20",
    participants: [
      { id: "p-9", name: "Coral Isn't Real", artistId: "art-coral-isnt-real", role: "primary artist", percentage: 82 },
      { id: "p-10", name: "Fieldnote Records", artistId: null, role: "label", percentage: 18 },
    ],
  },
  {
    releaseId: "rel-roadside-psalms",
    effectiveDate: "2024-05-10",
    participants: [
      { id: "p-11", name: "Theo Vantage", artistId: "art-theo-vantage", role: "primary artist", percentage: 74 },
      { id: "p-12", name: "Jonas Whitlock", artistId: null, role: "producer", percentage: 10 },
      { id: "p-13", name: "Del Ashby", artistId: null, role: "songwriter", percentage: 4 },
      { id: "p-14", name: "Fieldnote Records", artistId: null, role: "label", percentage: 12 },
    ],
  },
  {
    releaseId: "rel-late-harvest",
    effectiveDate: "2025-04-28",
    participants: [
      { id: "p-15", name: "Theo Vantage", artistId: "art-theo-vantage", role: "primary artist", percentage: 83 },
      { id: "p-16", name: "Fieldnote Records", artistId: null, role: "label", percentage: 17 },
    ],
  },
  {
    releaseId: "rel-cassette-garden",
    effectiveDate: "2024-12-11",
    participants: [
      { id: "p-17", name: "Nightbloom", artistId: "art-nightbloom", role: "primary artist", percentage: 77 },
      { id: "p-18", name: "Rae Solenne", artistId: null, role: "featured artist", percentage: 6 },
      { id: "p-19", name: "Fieldnote Records", artistId: null, role: "label", percentage: 17 },
    ],
  },
  {
    releaseId: "rel-undertow",
    effectiveDate: "2025-10-15",
    participants: [
      { id: "p-20", name: "Nightbloom", artistId: "art-nightbloom", role: "primary artist", percentage: 85 },
      { id: "p-21", name: "Fieldnote Records", artistId: null, role: "label", percentage: 15 },
    ],
  },
  {
    releaseId: "rel-slow-bloom",
    effectiveDate: "2025-06-09",
    participants: [
      { id: "p-22", name: "Lucia Ferra", artistId: "art-lucia-ferra", role: "primary artist", percentage: 73 },
      { id: "p-23", name: "Marisol Andrade", artistId: null, role: "producer", percentage: 11 },
      { id: "p-24", name: "Del Ashby", artistId: null, role: "songwriter", percentage: 3 },
      { id: "p-25", name: "Fieldnote Records", artistId: null, role: "label", percentage: 13 },
    ],
  },
  {
    releaseId: "rel-half-light",
    effectiveDate: "2026-03-02",
    participants: [
      { id: "p-26", name: "Lucia Ferra", artistId: "art-lucia-ferra", role: "primary artist", percentage: 81 },
      { id: "p-27", name: "Fieldnote Records", artistId: null, role: "label", percentage: 19 },
    ],
  },
  {
    releaseId: "rel-gravel-road",
    effectiveDate: "2024-08-19",
    participants: [
      { id: "p-28", name: "The Low Fields", artistId: "art-the-low-fields", role: "primary artist", percentage: 79 },
      { id: "p-29", name: "Devon Rourke", artistId: null, role: "producer", percentage: 8 },
      { id: "p-30", name: "Fieldnote Records", artistId: null, role: "label", percentage: 13 },
    ],
  },
  {
    releaseId: "rel-ember-iowa",
    effectiveDate: "2025-12-08",
    participants: [
      { id: "p-31", name: "The Low Fields", artistId: "art-the-low-fields", role: "primary artist", percentage: 84 },
      { id: "p-32", name: "Fieldnote Records", artistId: null, role: "label", percentage: 16 },
    ],
  },
  {
    releaseId: "rel-static-pastoral",
    effectiveDate: "2025-11-03",
    notes: "Self-produced; no outside producer credit.",
    participants: [
      { id: "p-33", name: "Kessler Wren", artistId: "art-kessler-wren", role: "primary artist", percentage: 88 },
      { id: "p-34", name: "Fieldnote Records", artistId: null, role: "label", percentage: 12 },
    ],
  },
  {
    releaseId: "rel-night-swim",
    effectiveDate: "2026-05-15",
    participants: [
      { id: "p-35", name: "Paper Moth", artistId: "art-paper-moth", role: "primary artist", percentage: 80 },
      { id: "p-36", name: "Fieldnote Records", artistId: null, role: "label", percentage: 20 },
    ],
  },
  {
    releaseId: "rel-soft-static",
    effectiveDate: "2026-06-20",
    participants: [
      { id: "p-37", name: "Paper Moth", artistId: "art-paper-moth", role: "primary artist", percentage: 80 },
      { id: "p-38", name: "Priya Ferro", artistId: null, role: "producer", percentage: 6 },
      { id: "p-39", name: "Fieldnote Records", artistId: null, role: "label", percentage: 14 },
    ],
  },
];

const payouts: Payout[] = [
  { id: "pay-001", artistId: "art-marigold-static", period: "2026-04", amount: 760.14, status: "paid", paidDate: "2026-05-08", method: "ACH" },
  { id: "pay-002", artistId: "art-marigold-static", period: "2026-05", amount: 795.62, status: "paid", paidDate: "2026-06-08", method: "ACH" },
  { id: "pay-003", artistId: "art-marigold-static", period: "2026-06", amount: 845.30, status: "processing", paidDate: null, method: "ACH" },
  { id: "pay-004", artistId: "art-marigold-static", period: "2026-07", amount: 261.85, status: "pending", paidDate: null, method: "ACH" },

  { id: "pay-005", artistId: "art-coral-isnt-real", period: "2026-04", amount: 480.20, status: "paid", paidDate: "2026-05-08", method: "ACH" },
  { id: "pay-006", artistId: "art-coral-isnt-real", period: "2026-05", amount: 500.45, status: "paid", paidDate: "2026-06-08", method: "ACH" },
  { id: "pay-007", artistId: "art-coral-isnt-real", period: "2026-06", amount: 612.90, status: "processing", paidDate: null, method: "ACH" },
  { id: "pay-008", artistId: "art-coral-isnt-real", period: "2026-07", amount: 194.70, status: "pending", paidDate: null, method: "ACH" },

  { id: "pay-009", artistId: "art-theo-vantage", period: "2026-04", amount: 395.05, status: "paid", paidDate: "2026-05-08", method: "Check" },
  { id: "pay-010", artistId: "art-theo-vantage", period: "2026-05", amount: 410.30, status: "paid", paidDate: "2026-06-08", method: "Check" },
  { id: "pay-011", artistId: "art-theo-vantage", period: "2026-06", amount: 429.85, status: "processing", paidDate: null, method: "Check" },
  { id: "pay-012", artistId: "art-theo-vantage", period: "2026-07", amount: 129.50, status: "pending", paidDate: null, method: "Check" },

  { id: "pay-013", artistId: "art-nightbloom", period: "2026-04", amount: 540.10, status: "paid", paidDate: "2026-05-08", method: "ACH" },
  { id: "pay-014", artistId: "art-nightbloom", period: "2026-05", amount: 559.75, status: "paid", paidDate: "2026-06-08", method: "ACH" },
  { id: "pay-015", artistId: "art-nightbloom", period: "2026-06", amount: 599.40, status: "processing", paidDate: null, method: "ACH" },
  { id: "pay-016", artistId: "art-nightbloom", period: "2026-07", amount: 180.25, status: "pending", paidDate: null, method: "ACH" },

  { id: "pay-017", artistId: "art-lucia-ferra", period: "2026-04", amount: 410.60, status: "paid", paidDate: "2026-05-08", method: "Wire" },
  { id: "pay-018", artistId: "art-lucia-ferra", period: "2026-05", amount: 380.15, status: "paid", paidDate: "2026-06-08", method: "Wire" },
  { id: "pay-019", artistId: "art-lucia-ferra", period: "2026-06", amount: 365.90, status: "processing", paidDate: null, method: "Wire" },
  { id: "pay-020", artistId: "art-lucia-ferra", period: "2026-07", amount: 110.40, status: "pending", paidDate: null, method: "Wire" },

  { id: "pay-021", artistId: "art-the-low-fields", period: "2026-04", amount: 615.80, status: "paid", paidDate: "2026-05-08", method: "ACH" },
  { id: "pay-022", artistId: "art-the-low-fields", period: "2026-05", amount: 645.25, status: "paid", paidDate: "2026-06-08", method: "ACH" },
  { id: "pay-023", artistId: "art-the-low-fields", period: "2026-06", amount: 680.55, status: "processing", paidDate: null, method: "ACH" },
  { id: "pay-024", artistId: "art-the-low-fields", period: "2026-07", amount: 205.10, status: "pending", paidDate: null, method: "ACH" },

  { id: "pay-025", artistId: "art-kessler-wren", period: "2026-04", amount: 140.30, status: "paid", paidDate: "2026-05-08", method: "Check" },
  { id: "pay-026", artistId: "art-kessler-wren", period: "2026-05", amount: 148.65, status: "paid", paidDate: "2026-06-08", method: "Check" },
  { id: "pay-027", artistId: "art-kessler-wren", period: "2026-06", amount: 160.20, status: "processing", paidDate: null, method: "Check" },
  { id: "pay-028", artistId: "art-kessler-wren", period: "2026-07", amount: 48.15, status: "pending", paidDate: null, method: "Check" },

  { id: "pay-029", artistId: "art-paper-moth", period: "2026-04", amount: 165.40, status: "paid", paidDate: "2026-05-08", method: "ACH" },
  { id: "pay-030", artistId: "art-paper-moth", period: "2026-05", amount: 190.75, status: "paid", paidDate: "2026-06-08", method: "ACH" },
  { id: "pay-031", artistId: "art-paper-moth", period: "2026-06", amount: 310.60, status: "processing", paidDate: null, method: "ACH" },
  { id: "pay-032", artistId: "art-paper-moth", period: "2026-07", amount: 95.30, status: "pending", paidDate: null, method: "ACH" },
];

export function getRoyaltySplits(): RoyaltySplit[] {
  return royaltySplits;
}

export function getRoyaltySplitByRelease(releaseId: string): RoyaltySplit | undefined {
  return royaltySplits.find((split) => split.releaseId === releaseId);
}

export function getPayouts(): Payout[] {
  return payouts;
}

export function getPayoutsByArtist(artistId: string): Payout[] {
  return payouts.filter((payout) => payout.artistId === artistId);
}

export function getPayoutsByStatus(status: PayoutStatus): Payout[] {
  return payouts.filter((payout) => payout.status === status);
}

export function getTotalByStatus(status: PayoutStatus): number {
  return payouts
    .filter((payout) => payout.status === status)
    .reduce((sum, payout) => sum + payout.amount, 0);
}

export function getPendingPayoutsTotal(): number {
  return getTotalByStatus("pending") + getTotalByStatus("processing");
}

export function getPaidPayoutsTotal(): number {
  return getTotalByStatus("paid");
}

export interface ArtistPayoutSummary {
  artistId: string;
  paid: number;
  processing: number;
  pending: number;
  lifetime: number;
}

export function getPayoutSummaryByArtist(): ArtistPayoutSummary[] {
  const artistIds = Array.from(new Set(payouts.map((payout) => payout.artistId)));
  return artistIds.map((artistId) => {
    const artistPayouts = getPayoutsByArtist(artistId);
    const paid = artistPayouts
      .filter((p) => p.status === "paid")
      .reduce((sum, p) => sum + p.amount, 0);
    const processing = artistPayouts
      .filter((p) => p.status === "processing")
      .reduce((sum, p) => sum + p.amount, 0);
    const pending = artistPayouts
      .filter((p) => p.status === "pending")
      .reduce((sum, p) => sum + p.amount, 0);
    return {
      artistId,
      paid,
      processing,
      pending,
      lifetime: paid + processing + pending,
    };
  });
}

export function getPayoutsSortedByPeriod(): Payout[] {
  return [...payouts].sort((a, b) => (a.period < b.period ? 1 : -1));
}

export function getAverageLabelShare(): number {
  const shares = royaltySplits.map((split) => {
    const label = split.participants.find((p) => p.role === "label");
    return label ? label.percentage : 0;
  });
  return Math.round((shares.reduce((sum, share) => sum + share, 0) / shares.length) * 10) / 10;
}
