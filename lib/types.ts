export type ReleaseType = "single" | "ep" | "album";

export type DistributionState = "pending" | "processing" | "delivered" | "live";

export type PayoutStatus = "pending" | "processing" | "paid";

export type RoyaltyRole =
  | "primary artist"
  | "featured artist"
  | "producer"
  | "songwriter"
  | "label";

export interface Artist {
  id: string;
  name: string;
  slug: string;
  genres: string[];
  hometown: string;
  joinedDate: string;
  bio: string;
  accentFrom: string;
  accentTo: string;
}

export interface Release {
  id: string;
  title: string;
  slug: string;
  type: ReleaseType;
  artistIds: string[];
  releaseDate: string;
  trackCount: number;
  upc: string;
  primaryGenre: string;
  coverFrom: string;
  coverTo: string;
}

export interface RoyaltyParticipant {
  id: string;
  name: string;
  artistId: string | null;
  role: RoyaltyRole;
  percentage: number;
}

export interface RoyaltySplit {
  releaseId: string;
  participants: RoyaltyParticipant[];
  effectiveDate: string;
  notes?: string;
}

export interface Payout {
  id: string;
  artistId: string;
  period: string;
  amount: number;
  status: PayoutStatus;
  paidDate: string | null;
  method: "ACH" | "Wire" | "Check";
}

export interface DspDelivery {
  platform: string;
  status: DistributionState;
  deliveredDate: string | null;
}

export interface DistributionRecord {
  releaseId: string;
  overallStatus: DistributionState;
  submittedDate: string;
  deliveries: DspDelivery[];
}

export interface MonthlyStreamPoint {
  month: string;
  streams: number;
  revenue: number;
}

export interface TerritoryShare {
  country: string;
  countryCode: string;
  streams: number;
  percentage: number;
}

export interface TopTrack {
  releaseId: string;
  trackTitle: string;
  streams: number;
  revenue: number;
}
