"use client";

import { useMemo, useState } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatCurrencyPrecise, formatDate, formatMonth } from "@/lib/format";
import type { PayoutStatus } from "@/lib/types";

export interface PayoutRow {
  id: string;
  artistName: string;
  period: string;
  amount: number;
  status: PayoutStatus;
  method: string;
  paidDate: string | null;
}

const FILTERS: { label: string; value: PayoutStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Paid", value: "paid" },
  { label: "Processing", value: "processing" },
  { label: "Pending", value: "pending" },
];

const STATUS_BADGE: Record<PayoutStatus, React.ComponentProps<typeof Badge>["variant"]> = {
  paid: "secondary",
  processing: "default",
  pending: "warning",
};

export function PayoutTable({ rows }: { rows: PayoutRow[] }) {
  const [filter, setFilter] = useState<PayoutStatus | "all">("all");

  const filteredRows = useMemo(() => {
    if (filter === "all") return rows;
    return rows.filter((row) => row.status === filter);
  }, [rows, filter]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((item) => {
          const count =
            item.value === "all"
              ? rows.length
              : rows.filter((row) => row.status === item.value).length;
          const isActive = filter === item.value;
          return (
            <button
              key={item.value}
              onClick={() => setFilter(item.value)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
              <span className={cn("ml-1.5", isActive ? "text-primary-foreground/70" : "text-muted-foreground/70")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Artist</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Paid Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium text-foreground">
                  {row.artistName}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatMonth(row.period)}
                </TableCell>
                <TableCell className="text-muted-foreground">{row.method}</TableCell>
                <TableCell>
                  <Badge variant={STATUS_BADGE[row.status]} className="capitalize">
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {row.paidDate ? formatDate(row.paidDate) : "—"}
                </TableCell>
                <TableCell className="text-right font-medium text-foreground">
                  {formatCurrencyPrecise(row.amount)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
