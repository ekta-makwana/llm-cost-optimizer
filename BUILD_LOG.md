# Build Log

**Assumptions:** Brief released on 2026-12-16, so my deadline is 2026-12-22, 11:59 PM IST.

## Day 1 — 2026-12-16
**Hours worked:** 4
**Shipped today:** Next.js (App Router, TypeScript, Tailwind) scaffold, Vitest, first monthly cost function with unit tests, core TypeScript types (models, workload lines, lever results), public GitHub repo, GitHub Actions CI (lint, type-check, tests) now green.
**Learned:** CI runs on a fresh checkout, so it exposed things my laptop hid: Next's generated LayoutProps type (needs `next typegen`) and vite missing under `--legacy-peer-deps`.
**Stuck on:** Three CI failures in a row (vitest peer-dependency conflict, missing LayoutProps type, vite not installed). Fixed each one by reading the failing step's log.
**Tomorrow:** Collect official prices for 6 providers into PRICING_SOURCES.md, add model data and the cost engine, message people for customer conversations.