import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-serif font-semibold text-primary-foreground">
        F
      </span>
      <span className="font-serif text-base font-medium leading-none tracking-tight">
        Fieldnote Records
      </span>
    </div>
  );
}
