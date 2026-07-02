import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, Coins, UploadCloud, BarChart3 } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Catalog overview & activity",
  },
  {
    label: "Royalties",
    href: "/royalties",
    icon: Coins,
    description: "Splits & payout history",
  },
  {
    label: "Distribution",
    href: "/distribution",
    icon: UploadCloud,
    description: "DSP delivery status",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    description: "Streams, territories, revenue",
  },
];
