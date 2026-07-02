"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SplashHeroProps {
  artistCount: number;
  releaseCount: number;
  monthlyStreams: string;
}

export function SplashHero({
  artistCount,
  releaseCount,
  monthlyStreams,
}: SplashHeroProps) {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background">
      {/* spine label, desktop only */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-14 border-r border-border lg:flex lg:items-center lg:justify-center">
        <span className="rotate-180 text-[11px] font-medium tracking-[0.3em] text-muted-foreground [writing-mode:vertical-rl]">
          FIELDNOTE RECORDS &middot; ESTD. 2023
        </span>
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24 lg:pl-28 lg:pr-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 text-xs font-medium tracking-[0.25em] text-primary uppercase"
        >
          Label Operations
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl font-serif text-[3.2rem] leading-[1.02] tracking-tight text-foreground sm:text-7xl lg:text-[5.5rem]"
        >
          Fieldnote
          <br />
          Records
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground"
        >
          Catalog, royalties, and distribution — built in-house, not
          rented.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <Button asChild size="lg" className="group">
            <Link href="/dashboard">
              Enter Site
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* floating catalog card, offset asymmetrically */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-6 bottom-16 hidden w-64 rounded-2xl bg-card p-5 shadow-soft-lg sm:right-10 sm:block lg:right-20 lg:bottom-24"
      >
        <p className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Catalog Card &middot; No. 001
        </p>
        <dl className="mt-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <dt className="text-sm text-muted-foreground">Artists</dt>
            <dd className="font-serif text-xl text-foreground">{artistCount}</dd>
          </div>
          <div className="flex items-baseline justify-between">
            <dt className="text-sm text-muted-foreground">Releases</dt>
            <dd className="font-serif text-xl text-foreground">{releaseCount}</dd>
          </div>
          <div className="flex items-baseline justify-between">
            <dt className="text-sm text-muted-foreground">Streams, 30d</dt>
            <dd className="font-serif text-xl text-secondary">{monthlyStreams}</dd>
          </div>
        </dl>
      </motion.div>
    </div>
  );
}
