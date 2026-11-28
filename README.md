# KisanLeaf AI

**From Seed to Market — Connecting Farmers, Workers and Agricultural Machines on One Platform.**

KisanLeaf AI is a mobile-first agriculture platform that supports a farmer through the whole
season — planning a crop, keeping farm records, finding workers, renting machinery, estimating
profit, and getting farming guidance — while connecting farmers, agricultural labourers, machine
owners and buyers on one platform.

Weather, live mandi prices, phone verification, reviews and online payment are **not** connected.
The interface says so instead of showing invented data.

## Technology

TanStack Start v1 (React 19) · Vite 8 · Tailwind CSS v4 · shadcn/ui · TanStack Query ·
Lovable Cloud (accounts, database, storage, server functions) · Lovable AI Gateway · Zod · Vitest.

## Pages

`/` farm dashboard · `/crops` crop records · `/calendar` tasks · `/labour` labour marketplace ·
`/machinery` machinery marketplace · `/marketplace` crop marketplace · `/mandi` mandi prices ·
`/history` farm diary and bookings · `/assistant` AI assistant · `/health` crop leaf assessment ·
`/planner` crop planner · `/profit` profit calculator.

## Data model

Six tables in `public`, all with row level security: `profiles`, `user_roles`
(`farmer | labourer | machine_owner | buyer | admin`), `crops`, `tasks`, `listings`
(`labour | machine | crop`), `bookings`. Private rows are readable only by their owner; listings
are public to read and owner-only to write; bookings are readable only by the requester or the
owner. Booking status changes go through the database function `update_booking`, never a direct
client update.

## Development

```bash
bun install
bun run dev      # http://localhost:8080
bun run test     # vitest
bun run lint
bun run build
```

Server-side environment variables are `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and
`SUPABASE_PROJECT_ID`; the `VITE_`-prefixed copies are the browser-safe ones. Secrets are managed
in Lovable and never committed.

## Documentation

Full documentation — routes, table and policy details, the booking state machine, business rules,
AI safety rules, design system, and how the build maps to the original brief — is in
`KisanLeaf_AI_Documentation.md`. Open tasks are tracked in `roadmap.md`; project rules are in
`AGENTS.md`.

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4baa2da1-2470-4df6-99d6-db5f71c05b28).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back
  into Lovable, ready for your next prompt.

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
