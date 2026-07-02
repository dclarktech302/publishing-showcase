import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { NAV_ITEMS } from "@/components/nav/nav-items";
import { FadeIn } from "@/components/features/fade-in";

export function QuickNav() {
  const items = NAV_ITEMS.filter((item) => item.href !== "/dashboard");

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <FadeIn key={item.href} index={index}>
            <Link
              href={item.href}
              className="group flex h-full flex-col justify-between gap-6 rounded-2xl bg-card p-5 shadow-soft transition-shadow hover:shadow-soft-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent">
                  <Icon className="size-4 text-accent-foreground" />
                </span>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div>
                <p className="font-serif text-lg text-foreground">{item.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Link>
          </FadeIn>
        );
      })}
    </div>
  );
}
