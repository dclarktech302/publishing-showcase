import type { Metadata } from "next";
import { Coins, Clock, FileSignature, Percent } from "lucide-react";

import { PageHeader } from "@/components/features/page-header";
import { MetricCard } from "@/components/features/dashboard/metric-card";
import { FadeIn } from "@/components/features/fade-in";
import { SplitsList } from "@/components/features/royalties/splits-list";
import { PayoutTable, type PayoutRow } from "@/components/features/royalties/payout-table";
import {
  getPaidPayoutsTotal,
  getPendingPayoutsTotal,
  getRoyaltySplits,
  getAverageLabelShare,
  getPayoutsSortedByPeriod,
} from "@/lib/data/royalties";
import { getArtistById } from "@/lib/data/artists";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Royalties — Fieldnote Records",
};

export default function RoyaltiesPage() {
  const paidTotal = getPaidPayoutsTotal();
  const pendingTotal = getPendingPayoutsTotal();
  const splitCount = getRoyaltySplits().length;
  const avgLabelShare = getAverageLabelShare();

  const payoutRows: PayoutRow[] = getPayoutsSortedByPeriod().map((payout) => ({
    id: payout.id,
    artistName: getArtistById(payout.artistId)?.name ?? "Unknown Artist",
    period: payout.period,
    amount: payout.amount,
    status: payout.status,
    method: payout.method,
    paidDate: payout.paidDate,
  }));

  return (
    <div>
      <PageHeader
        title="Royalties"
        description="Every split is on file and every payout is tracked here — no waiting on a statement PDF to know where the money goes."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FadeIn index={0}>
          <MetricCard
            label="Paid to Roster"
            value={formatCurrency(paidTotal)}
            sublabel="last two closed periods"
            icon={Coins}
            tone="secondary"
          />
        </FadeIn>
        <FadeIn index={1}>
          <MetricCard
            label="Processing + Pending"
            value={formatCurrency(pendingTotal)}
            sublabel="not yet in an artist's account"
            icon={Clock}
          />
        </FadeIn>
        <FadeIn index={2}>
          <MetricCard
            label="Splits on File"
            value={String(splitCount)}
            sublabel="one per release, no exceptions"
            icon={FileSignature}
          />
        </FadeIn>
        <FadeIn index={3}>
          <MetricCard
            label="Avg. Label Share"
            value={`${avgLabelShare}%`}
            sublabel="across the active catalog"
            icon={Percent}
          />
        </FadeIn>
      </div>

      <div className="mt-12">
        <h2 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Splits by Release
        </h2>
        <SplitsList />
      </div>

      <div className="mt-12">
        <h2 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Payout History
        </h2>
        <PayoutTable rows={payoutRows} />
      </div>
    </div>
  );
}
