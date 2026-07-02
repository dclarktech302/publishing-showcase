import { getDistributionRecords, getDeliveryProgress } from "@/lib/data/distribution";
import { getReleaseById } from "@/lib/data/releases";
import { getPayouts, getRoyaltySplitByRelease } from "@/lib/data/royalties";
import { formatCurrency, formatDate } from "@/lib/format";

export interface ActivityItem {
  id: string;
  date: string;
  kind: "delivery" | "payout" | "split";
  title: string;
  description: string;
}

export function getRecentActivity(): ActivityItem[] {
  const items: ActivityItem[] = [];

  for (const record of getDistributionRecords()) {
    if (record.overallStatus === "live") continue;
    const release = getReleaseById(record.releaseId);
    if (!release) continue;
    const progress = getDeliveryProgress(record);

    items.push({
      id: `delivery-${record.releaseId}`,
      date: record.submittedDate,
      kind: "delivery",
      title:
        record.overallStatus === "pending"
          ? `"${release.title}" submitted for distribution`
          : `"${release.title}" delivery in progress`,
      description:
        record.overallStatus === "pending"
          ? `Scheduled for release ${formatDate(release.releaseDate)}`
          : `${progress}% of DSPs live`,
    });

    const split = getRoyaltySplitByRelease(record.releaseId);
    if (split) {
      items.push({
        id: `split-${record.releaseId}`,
        date: split.effectiveDate,
        kind: "split",
        title: `Royalty split confirmed for "${release.title}"`,
        description: `${split.participants.length} participants on file`,
      });
    }
  }

  const payouts = getPayouts();
  const paidRecent = payouts.filter(
    (p) => p.status === "paid" && p.period === "2026-05",
  );
  if (paidRecent.length > 0) {
    const total = paidRecent.reduce((sum, p) => sum + p.amount, 0);
    items.push({
      id: "payout-batch-2026-05",
      date: paidRecent[0].paidDate ?? "2026-06-08",
      kind: "payout",
      title: "May payouts sent to roster",
      description: `${paidRecent.length} artists paid — ${formatCurrency(total)} total`,
    });
  }

  const processingRecent = payouts.filter(
    (p) => p.status === "processing" && p.period === "2026-06",
  );
  if (processingRecent.length > 0) {
    const total = processingRecent.reduce((sum, p) => sum + p.amount, 0);
    items.push({
      id: "payout-batch-2026-06",
      date: "2026-07-01",
      kind: "payout",
      title: "June payouts entering processing",
      description: `${formatCurrency(total)} across ${processingRecent.length} artists`,
    });
  }

  return items.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}
