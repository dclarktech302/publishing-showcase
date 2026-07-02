"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import { BrandMark } from "@/components/nav/brand-mark";
import { SidebarNavLinks } from "@/components/nav/sidebar-nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface md:flex">
        <div className="px-6 py-7">
          <BrandMark />
        </div>
        <div className="flex-1 overflow-y-auto px-4">
          <SidebarNavLinks />
        </div>
        <div className="px-6 py-6">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Catalog, royalties, and distribution — built in-house, not
            rented.
          </p>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/90 px-4 py-4 backdrop-blur-sm md:hidden">
          <BrandMark />
          <Sheet open={open} onOpenChange={setOpen}>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </Button>
            <SheetContent side="left" className="bg-surface">
              <SheetHeader>
                <BrandMark />
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto px-4">
                <SidebarNavLinks onNavigate={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </header>

        <main className="flex-1 px-5 py-8 md:px-10 md:py-12">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
