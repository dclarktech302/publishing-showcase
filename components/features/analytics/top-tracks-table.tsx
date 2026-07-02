import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCompactNumber, formatCurrency } from "@/lib/format";

export interface TopTrackRow {
  rank: number;
  trackTitle: string;
  artistNames: string;
  streams: number;
  revenue: number;
}

export function TopTracksTable({ rows }: { rows: TopTrackRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">#</TableHead>
          <TableHead>Track</TableHead>
          <TableHead className="text-right">Streams</TableHead>
          <TableHead className="text-right">Revenue</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.rank}>
            <TableCell className="text-muted-foreground">{row.rank}</TableCell>
            <TableCell>
              <p className="font-medium text-foreground">{row.trackTitle}</p>
              <p className="text-xs text-muted-foreground">{row.artistNames}</p>
            </TableCell>
            <TableCell className="text-right text-foreground">
              {formatCompactNumber(row.streams)}
            </TableCell>
            <TableCell className="text-right font-medium text-foreground">
              {formatCurrency(row.revenue)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
