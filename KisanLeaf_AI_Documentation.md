# KisanLeaf AI — Project Documentation

**Tagline:** *From Seed to Market — Connecting Farmers, Workers and Agricultural Machines on One Platform.*

**Document date:** 28 November 2026
**App name:** KisanLeaf AI
**Repository:** Screenshot Spark Replica (Lovable project `4baa2da1-2470-4df6-99d6-db5f71c05b28`)

---

## 1. What the product is

KisanLeaf AI is a mobile-first agriculture platform that supports a farmer through the whole
farming season — planning a crop, keeping farm records, finding workers, renting machinery,
estimating profit, and getting farming guidance — while connecting four kinds of people on one
platform:

| Account type | What they do on KisanLeaf AI |
| --- | --- |
| Farmer | Keeps crop and task records, hires labour, rents machines, estimates returns, asks the assistant |
| Labourer | Lists skills, location and wage, receives and answers booking requests |
| Machine owner | Lists equipment with a rental price, receives and answers booking requests |
| Buyer / trader | Browses crop listings and contacts farmers |

A fifth role, `admin`, exists in the database but has no admin dashboard or tools yet.

The product is deliberately honest about what is not real: weather, live mandi prices, phone
verification, reviews, and online payment are **not** connected, and the interface says so rather
than showing invented data.

---

## 2. Technology stack

| Layer | Technology |
| --- | --- |
| Framework | TanStack Start v1 (React 19, file-based routing, SSR) |
| Build tool | Vite 8 with `@lovable.dev/vite-tanstack-config` |
| Server runtime | Nitro, built for Cloudflare Workers (workerd, not Node) |
| Styling | Tailwind CSS v4 (CSS-first config in `src/styles.css`, no `tailwind.config.js`) |
| Components | shadcn/ui on Radix primitives (`src/components/ui/`), lucide-react icons |
| Data fetching | TanStack Query |
| Backend | Lovable Cloud (accounts, database, storage, server functions) |
| AI | Lovable AI Gateway via `@lovable.dev/ai-gateway` |
| Validation | Zod |
| Tests | Vitest + Testing Library (jsdom) |
| Package manager | bun |

Key dependency versions: `@tanstack/react-start` 1.168.61, `@tanstack/react-router` 1.170.42,
`react` 19.2, `tailwindcss` 4.3.5, `vite` 8.1.7, `vitest` 4.1.12.

---

## 3. Repository layout

```text
.
├── AGENTS.md                     Project rules (Lovable-managed block + app-structure rules)
├── README.md                     Short project readme
├── roadmap.md                    MVP task list
├── drizzle/migrations/           Schema migration applied to the database
│   └── 0000_kisanleaf_mvp.sql
├── public/                       favicon.ico, robots.txt
├── src/
│   ├── router.tsx                Router factory
│   ├── server.ts                 SSR entry (error wrapper)
│   ├── start.ts                  Start instance: error, CSRF and auth middleware
│   ├── styles.css                Design system: tokens, fonts, custom classes
│   ├── assets/kisan-fields.asset.json   Hero photo pointer
│   ├── components/
│   │   ├── farm-context.tsx      FarmProvider, useFarm, useFarmData
│   │   ├── kisan-workspace.tsx   The whole app UI (nav, pages, dialogs, cards)
│   │   └── ui/                   shadcn/ui primitives
│   ├── integrations/
│   │   ├── lovable/index.ts      Google / Lovable OAuth helper (auto-generated)
│   │   └── supabase/             client, types, auth middleware, attacher (auto-generated)
│   ├── lib/
│   │   ├── assistant.functions.ts  askFarmer server function
│   │   ├── farm-rules.ts         Pure business rules
│   │   ├── error-page.ts, error-capture.ts, lovable-error-reporting.ts, utils.ts
│   ├── routes/                   One file per page
│   └── test/                     app-routing.test.tsx, farm-rules.test.ts, setup.ts
└── supabase/config.toml          Cloud configuration (auto-generated)
```

---

## 4. Pages and routes

Every page renders through the shared `KisanWorkspace` component and sets its own page title and
description for search engines and link previews.

| URL | Page | What is on it |
| --- | --- | --- |
| `/` | Farm dashboard | Farm banner, four summary cards, six quick actions, crop preview, today's tasks, weather card, market watch card, voice bar |
| `/crops` | My crops | All crop records with area, soil and sowing date; add and delete |
| `/calendar` | Farm calendar | Task list with due dates and completion checkboxes |
| `/labour` | Find labour | Searchable labour listings, add listing, request booking |
| `/machinery` | Rent machinery | Searchable machine listings, add listing, request booking |
| `/marketplace` | Crop marketplace | Crop listings for buyers, add listing, request booking |
| `/mandi` | Mandi prices | Notice that no verified price feed is connected, links to Agmarknet and eNAM, plus the net-return calculator |
| `/history` | Farm diary | Booking history with status and the actions each participant may take |
| `/assistant` | AI assistant | Question box, voice input, read-aloud answers |
| `/health` | Crop health | Leaf photo upload (tomato and potato) and assessment |
| `/planner` | Crop planner | Farm-detail form that asks the assistant for crop recommendations |
| `/profit` | Profit calculator | Sale and expense inputs, net return, cultivation cost, profit or loss |

Sidebar navigation is split into **Your farm workspace** (the eight pages from `/` to `/history`)
and **Intelligent farming** (assistant, crop health, profit calculator). When the language
selector is set to Hindi or Bhojpuri, the sidebar labels switch to Hindi.

---

## 5. Data model

Six tables, all in `public`, all with row level security enabled. The migration lives in
`drizzle/migrations/0000_kisanleaf_mvp.sql`; schema changes are made through Lovable, not by
editing that file.

### profiles — one row per account
| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Primary key, references the auth user, cascades on delete |
| `name` | text | Defaults to `''` |
| `village` | text | Village / district / state |
| `phone` | text | Not phone-verified |
| `land_area` | numeric | Acres, default 0 |
| `language` | text | Default `'English'` |

### user_roles — one row per account
| Column | Type | Notes |
| --- | --- | --- |
| `user_id` | uuid | Primary key, references the auth user, cascades on delete |
| `role` | `app_role` | Enum: `farmer`, `labourer`, `machine_owner`, `buyer`, `admin`; default `farmer` |

### crops — a farmer's crop records
| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Generated |
| `user_id` | uuid | Owner |
| `name` | text | Required |
| `area` | numeric | Checked `> 0` |
| `sown_on` | date | Required |
| `soil` | text | Default `'Loamy'` |
| `created_at` | timestamptz | Default now |

### tasks — the farm calendar
| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Generated |
| `user_id` | uuid | Owner |
| `title` | text | Required |
| `due_on` | date | Required |
| `completed` | boolean | Default false |

### listings — labour, machine and crop offers
| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Generated |
| `owner_id` | uuid | Owner |
| `kind` | text | Checked: `'labour'`, `'machine'`, `'crop'` |
| `title`, `location`, `description` | text | Description defaults to `''` |
| `price` | numeric | Checked `> 0` |
| `unit` | text | Default `'day'`; UI offers day, hour, quintal, kg |
| `available` | boolean | Default true |
| `created_at` | timestamptz | Default now |

### bookings — booking requests and their state
| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid | Generated |
| `requester_id` | uuid | The farmer asking |
| `owner_id` | uuid | The listing owner |
| `listing_id` | uuid | The listing booked |
| `work_date` | date | Required |
| `quantity` | integer | Checked `> 0` |
| `total` | numeric | Checked `> 0` |
| `status` | text | Checked against the seven statuses below; default `'Requested'` |
| `created_at` | timestamptz | Default now |

### Row level security

| Table | Read | Write |
| --- | --- | --- |
| `profiles` | Own row only | Own row only |
| `user_roles` | Own row only (SELECT only) | None from the app |
| `crops` | Own rows | Own rows |
| `tasks` | Own rows | Own rows |
| `listings` | Anyone, including signed-out visitors | Owner only (insert, update, delete) |
| `bookings` | Only the requester or the owner | Requester may insert a valid new request; nobody may update directly |

The booking insert policy is the trust anchor: the requester must be the current user, the status
must start at `Requested`, the listing must belong to the stated owner, the owner must not be the
requester, the listing must be available, and `total` must equal `price × quantity`.

---

## 6. Booking lifecycle

Statuses are fixed: `Requested → Accepted | Rejected → Confirmed → In Progress → Completed`, with
`Cancelled` available before work starts.

```text
                         ┌──────────┐
        farmer requests  │Requested │
                    ───► │          │
                         └────┬─────┘
              owner accepts   │   owner rejects
                 ┌────────────┴────────────┐
                 ▼                         ▼
           ┌──────────┐              ┌──────────┐
           │ Accepted │              │ Rejected │  (terminal)
           └────┬─────┘              └──────────┘
    farmer confirms
                 ▼
           ┌───────────┐
           │ Confirmed │
           └────┬──────┘
     owner starts work
                 ▼
           ┌─────────────┐
           │ In Progress │
           └────┬────────┘
     owner completes
                 ▼
           ┌───────────┐
           │ Completed │  (terminal)
           └───────────┘

   Cancelled: farmer may cancel while Requested, Accepted or Confirmed.
```

Every transition goes through the database function `update_booking(booking_id, next_status)`,
which is `SECURITY DEFINER`, locked to `authenticated`, and revoked from `PUBLIC`. The client
calls it with `supabase.rpc('update_booking', ...)`, so the rules cannot be bypassed by editing
the row directly. The function checks the caller's identity, the current status and the requested
next status, and raises an error for anything not in the table above.

Buttons in **Farm diary** are shown only to the participant who may perform that action, matching
the same table.

---

## 7. Business rules

`src/lib/farm-rules.ts` holds the arithmetic in one place so the UI and the tests agree:

- `netReturn(quantity, price, transport, packaging, commission)` =
  `quantity × price − transport − packaging − commission`
- `bookingTotal(price, quantity)` = `price × quantity`
- `bookingStatuses` = the seven statuses listed above

The profit calculator shows three numbers: estimated sale net return, total cultivation expenses
(seed, fertilizer, labour, machinery, irrigation, other), and estimated profit or loss. Commission
is entered as a rupee amount, not a percentage. Everything is labelled an estimate.

---

## 8. Accounts, roles and sign-in

- **Email and password.** Passwords need at least 8 characters. New accounts must confirm their
  email address before signing in — there is no auto-confirmation.
- **Google** and **Sign in with Lovable** through `lovable.auth.signInWithOAuth`, with the
  redirect target set to the site origin, never a protected route.
- **Role selection** happens at sign-up (Farmer, Labourer, Machine owner, Buyer / trader). A
  database trigger on new auth users creates the `profiles` row and the `user_roles` row in one
  step, and falls back to `farmer` for any missing or invalid role. `admin` cannot be chosen at
  sign-up.
- **Sign-out** is available in the account dialog.
- A visitor who is not signed in can still browse every page; asking for a protected action opens
  the sign-in dialog instead of redirecting, so there are no redirect loops.

`FarmProvider` in `src/components/farm-context.tsx` is the only place that listens for auth
changes. It refreshes the router and the cached farm data on sign-in, sign-out and profile
updates, and clears the cache on sign-out so one account never sees another's records.

---

## 9. AI assistant

`askFarmer` in `src/lib/assistant.functions.ts` is a POST server function protected by
`requireSupabaseAuth`, so only signed-in users can call it and the model credentials stay on the
server. Input is validated: a question of 2–3000 characters, a language of English, Hindi or
Bhojpuri, and an optional image.

It calls the Lovable AI Gateway with the `openai/gpt-6-astra` model on the responses surface and
passes a fixed safety instruction. The assistant must:

- Reply in simple, concise language in the chosen language.
- Never invent current weather, market prices, test results or verified availability.
- Present estimates as estimates, and never claim a booking or record was saved.
- For leaf photos, start with tomato and potato only, ask for a clearer photo when unclear, and
  describe possible causes rather than a confirmed diagnosis.
- Never invent confidence percentages.
- Not recommend pesticide products or doses without official local label directions; instead offer
  safe integrated pest management, protective equipment and expert consultation.
- Ask for crop, location, soil or season when the question is missing them.

The same component serves `/assistant`, `/health` and `/planner`, changing its prompt and showing a
photo upload on the crop-health page. Photos are rejected above 5 MB in the browser and capped at
about 7 MB by the validator. Voice input uses the browser's speech recognition (`en-IN` for
English, `hi-IN` for Hindi and Bhojpuri) and answers can be read aloud with speech synthesis.
Both depend on browser support, and the page says so.

---

## 10. Trust, safety and transparency rules

These are product rules, not just copy. They are enforced in the interface and the data model:

| Area | Current state | How it is shown |
| --- | --- | --- |
| Weather | No weather service connected | Dashboard shows `— °C`, "Not connected"; dialog points to official IMD forecasts |
| Mandi prices | No verified price feed | Notice on `/mandi`, links to Agmarknet and eNAM, no numbers presented as live |
| Payments | Offline | Booking dialog and history say payment is arranged offline |
| Listings | Owner-provided | Each card says "Owner-provided · Not independently verified" |
| Phone numbers | Not verified | Account dialog says so |
| Reviews | Not built | No review UI, no seeded reviews |
| Crop health | Assessment only | "Not a confirmed diagnosis", expert consultation advised |
| Support | Signposted | Farmer support dialog names the local Krishi Vigyan Kendra and the Kisan Call Centre on 1800-180-1551 |

No fake profiles, fake reviews, fake payments, fake prices or fake weather exist anywhere in the
app, and none should be added.

---

## 11. Design system

- **Theme:** green and white, defined as oklch tokens in `src/styles.css`. Primary is a deep farm
  green (`oklch(0.45 0.115 151)`), with `--sun`, `--sky` and `--violet` accents and a dark variant.
- **Font:** DM Sans, loaded with a `<link>` in `src/routes/__root.tsx` and named in `--font-sans`.
- **Currency:** rupees formatted with `Intl.NumberFormat('en-IN')`, no decimals.
- **Layout:** fixed 234px sidebar, 79px top bar, content capped at 1450px; the sidebar collapses
  to a hamburger drawer below the `md` breakpoint.
- **Custom classes** (in `styles.css`, used instead of one-off utility colours):
  `app-sidebar`, `brand`, `nav-label`, `nav-item`, `app-main`, `topbar`, `content`,
  `page-heading`, `farm-banner`, `banner-content`, `summary-grid`, `summary-card`, `summary-icon`,
  `section-title`, `section-row`, `quick-grid`, `quick-action`, `lower-grid`, `record-card`,
  `empty-state`, `voice-bar`, `voice-circle`, `field`, `form-grid`, `market-grid`, `chat-message`,
  `search-input`.
- **Accessibility:** icon-only buttons carry `aria-label`, checkboxes are labelled, form fields are
  real `<label>` elements, and the hero image has descriptive alt text.
- **States:** loading, error with retry, empty states with a next step, and success toasts.

The dashboard hero photo is served from a relative asset path, so it is intentionally not used as
a social preview image.

---

## 12. Development

### Commands

```bash
bun install        # install dependencies
bun run dev        # start the dev server (sandbox: http://localhost:8080)
bun run build      # production build
bun run preview    # serve the build
bun run lint       # eslint
bun run test       # vitest run
bun run format     # prettier
```

### Environment variables

Server side (never sent to the browser): `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`,
`SUPABASE_PROJECT_ID`.
Browser side (safe to expose, RLS still applies): the same three with a `VITE_` prefix.
`LOVABLE_API_KEY` is used by the AI Gateway and connectors and must stay out of browser code.
Secrets are managed in Lovable, not committed to the repository.

### Server and browser boundaries

- App-internal server logic uses `createServerFn` from `@tanstack/react-start`.
- `src/start.ts` registers `attachSupabaseAuth` as function middleware so protected server
  functions receive the user's bearer token, plus error and CSRF middleware for server functions.
- Anything that runs server-side executes on workerd, not Node, so Node-only APIs must be avoided.
- Browser-only browser APIs (speech recognition, speech synthesis) are used only inside event
  handlers, never during render.

### Testing

`bun run test` runs Vitest in jsdom. Current suite: 4 tests in 2 files, all passing.

- `src/test/farm-rules.test.ts` — net return arithmetic, group booking total, and the exact list
  of seven booking statuses.
- `src/test/app-routing.test.tsx` — `/` matches a real page instead of falling through to not
  found.

When a rule the user cares about changes (prices, statuses, permissions), add a small test beside
these that asserts the concrete value.

---

## 13. How the original brief maps to the build

The brief (`PROJECT_NAME_KisanLeaf_AI_pasted.md`, 30 sections) is the source of requirements.
Status against it:

**Built and working:** account setup with four selectable roles and secure login (1), crop records
and a task calendar (8, partially 21), labour marketplace with listings and booking requests (15),
machinery marketplace with the full seven-status booking flow (16), crop marketplace (13), profit
calculator (14), AI assistant with voice input and read-aloud answers (22), crop leaf assessment
(3, tomato and potato), crop planner (2, guidance only), mandi transparency page (11), real backend
with row level security (28), green and white mobile-first interface (29), trust and transparency
labelling (27).

**Deliberately marked unavailable:** weather intelligence (6), verified mandi price feeds (11),
online payments, phone verification, reviews.

**Not started — expansion work:** soil health assistant with test reports (5), smart irrigation and
fertilizer scheduler (7), harvesting assistant (9), post-harvest storage guidance (10), AI matching
and ranking (17), farm digital twin and what-if simulator (18), AI crop autopsy (19), community
pest radar (20), full low-literacy picture mode (23), offline mode (24), labourer and machine-owner
specific dashboards (3, 4), admin dashboard (26), and the remaining profile fields such as
availability calendars, working distance, soil reports, and machine photographs.

`roadmap.md` at the repository root tracks the open MVP items.

---

## 14. Known limitations

- A farmer, labourer, machine owner and buyer all land on the same workspace; role-specific
  dashboards are not built.
- Listings carry no photographs, availability calendars or service radius yet.
- Buyer offers are modelled as booking requests; there is no separate offer and acceptance flow.
- Notifications are a placeholder that reports "No new notifications".
- Bhojpuri is offered in the interface and to the assistant, but voice recognition falls back to
  Hindi because the browser has no Bhojpuri model.
- Deleting a crop record asks for confirmation in a browser dialog.
- Records cannot be edited after creation — only added or deleted (crops) or toggled (tasks).

---

## 15. Conventions to keep

- Public pages share `KisanWorkspace` and set their own metadata; protected actions are gated
  inline so visitors can browse without redirect loops.
- `FarmProvider` owns the only auth-state listener.
- Private records rely on user-scoped database policies, never on filtering in the browser.
- Booking state changes always go through `update_booking`, never a direct client update.
- AI calls go through authenticated server functions and the Lovable AI Gateway so credentials and
  safety instructions stay server-side.
- Do not edit auto-generated files: `src/integrations/supabase/*`, `src/routeTree.gen.ts`,
  `.env`, `supabase/config.toml`, `src/generated/ai-gateway/*`.
- Do not add or edit migration files by hand; ask for the schema change instead.
