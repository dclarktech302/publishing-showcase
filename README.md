# Fieldnote Records — Internal Platform (Showcase)

A standalone Next.js demo built as a Denkore Group portfolio piece: a
fictional record label's internal catalog, royalty, and distribution
platform. Everything is static mock data — no backend, no auth, no
external services.

## Stack

- Next.js 16 (App Router) + TypeScript (strict)
- Tailwind CSS v4 (CSS-first theme, no config file)
- shadcn/ui-style components (hand-rolled, no registry dependency)
- motion/react for entrance and scroll animation
- Fraunces + Inter via `next/font/google`

## Structure

```
app/
  page.tsx                 → splash screen
  (app)/layout.tsx          → shared nav shell
  (app)/dashboard/          → overview, metrics, activity
  (app)/royalties/          → splits & payout history
  (app)/distribution/       → DSP delivery status
  (app)/analytics/          → streams, territories, revenue
lib/
  types.ts
  data/                    → typed mock service functions per domain
components/
  ui/                      → shadcn-style primitives
  nav/                     → sidebar + mobile drawer
  features/                → page-specific components
```

## Development

```bash
npm install
npm run dev
```
