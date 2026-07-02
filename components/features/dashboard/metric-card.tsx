import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  sublabel: string;
  icon: LucideIcon;
  tone?: "default" | "secondary";
}

export function MetricCard({
  label,
  value,
  sublabel,
  icon: Icon,
  tone = "default",
}: MetricCardProps) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4 py-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <span
            className={cn(
              "flex size-9 items-center justify-center rounded-full",
              tone === "secondary" ? "bg-secondary/10" : "bg-primary/10",
            )}
          >
            <Icon
              className={cn(
                "size-4",
                tone === "secondary" ? "text-secondary" : "text-primary",
              )}
            />
          </span>
        </div>
        <div>
          <p className="font-serif text-3xl tracking-tight text-foreground">
            {value}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{sublabel}</p>
        </div>
      </CardContent>
    </Card>
  );
}
