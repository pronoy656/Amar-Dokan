# Amar Dokan — Architecture / ফোল্ডার ম্যাপ

Next.js (App Router) + Prisma (PostgreSQL/Neon) + Auth.js. This file is the map:
where things live, and where a new feature's files should go.

## `src/app/` — routes

| Path | What |
|---|---|
| `page.tsx` | Landing page — slim composition only; sections live in `components/landing/sections/` |
| `layout.tsx`, `globals.css`, `manifest.ts`, `icon.svg`, `favicon.ico`, `opengraph-image.tsx` | Root shell, styles, PWA manifest, icons, OG image |
| `(auth)/` | login, register, forgot/reset password, accept-invite (+ shared auth layout with artwork) |
| `(dashboard)/` | Owner/staff app: dashboard, products, sales, invoices, customers, expenses, reports, billing, admin (shop settings/staff), platform-admin |
| `portal/` | Customer portal (phone + OTP login, own dues/invoices) |
| `payment/result/` | Payment gateway return page |
| `api/` | Route handlers: `auth/` (NextAuth + register/reset/invite), `payments/` (subscription, due, callback, IPN), `portal/` (OTP send/verify + data), `admin/shop`, `reports/export`, `cron/nightly-report` |

Route groups `(auth)` / `(dashboard)` share a layout but add no URL segment.

## `src/components/` — by feature

One folder per feature area; a component lives with the feature it serves.

- `landing/` — marketing page pieces: `scroll-reveal`, `install-button`, `video-modal`, `faq-item`, and `sections/` (the page itself, split by section: `shared` = Annotation/SectionHeading/handwriting, `hero` = Nav+Hero+DashboardMock, `payments`, `features`, `benefits`, `dashboard-panel`, `app-intro`, `integrations`, `branding`, `closing` = Story/Pricing/Faq/Cta/Footer)
- `products/`, `sales/` (POS + barcode scanner), `invoices/`, `customers/`, `expenses/`, `dashboard/` (chart), `billing/`, `admin/` (settings/staff), `portal/`
- `layout/` — dashboard sidebar/skeleton; `brand/` — Logo; `pwa/` — bottom nav, service-worker register
- `ui/` — shared primitives (button, card, input, badge) — feature-agnostic only

## `src/lib/` — domain logic (pure where possible, `*.test.ts` beside each)

- **Money & time:** `money.ts` (poisha math/formatting), `dhaka-time.ts`, `invoice-no.ts`, `phone.ts`, `barcode.ts`, `utils.ts` (cn)
- **Sales domain:** `due-settlement.ts`, `invoice-payment.ts`, `returns.ts`
- **Auth & roles:** `roles.ts`, `platform-admin.ts`, `staff-invite.ts`, `rate-limit.ts`, `proxy-routes.ts` (route guard rules)
- **Payments:** `payments.ts`, `sslcommerz.ts`
- **Portal:** `portal-otp.ts`, `portal-rate-limit.ts`
- **Reports & reminders:** `reports.ts`, `nightly-report.ts`, `reminders.ts`, `mail.ts`, `sms.ts`, `whatsapp.ts`
- **Infra:** `db.ts` (Prisma client), `shop.ts` (current-shop lookup), `tx-retry.ts`

Rule of thumb: business rules go in `lib/` as pure functions with a test file;
route handlers and components stay thin and call into `lib/`.

## `public/` — static assets, by section

- `icons/` — PWA icons (192/512/maskable, apple-touch) — referenced by `manifest.ts` + `layout.tsx`
- `videos/` — landing marketing/walkthrough videos
- `login-artwork-transparent.png` — auth layout artwork
- `logo.svg` — brand logo; `sw.js` — service worker
- Cleanup candidates (not deleted yet, verify before removing): unused default
  Next.js SVGs (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`),
  duplicate `icons/icon-512-maskable (1).png`, and `Your Business in One Place.png`
  (only mentioned in a comment in `(auth)/layout.tsx`; the page uses
  `login-artwork-transparent.png`).

## Adding a new feature — where files go

1. **Page:** `src/app/(dashboard)/<feature>/page.tsx` (or `(auth)/`, `portal/` as fits).
2. **Components:** `src/components/<feature>/…`; only truly generic pieces go in `ui/`.
3. **Logic:** pure rules in `src/lib/<feature>.ts` + `src/lib/<feature>.test.ts`.
4. **API:** `src/app/api/<feature>/route.ts`, thin — validate, call `lib/`, respond.
5. **Assets:** `public/<section>/…` (new folder per section, like `icons/`, `videos/`).
6. **Landing copy/sections:** edit the matching file in `components/landing/sections/`;
   shared bits (Annotation, SectionHeading, handwriting) live in `sections/shared.tsx`.

Keep files focused: when a page file grows past a few hundred lines, split it by
section/feature the way the landing page is split — move code verbatim first,
refactor second, so behavior never changes silently.

## State management & demo/mock data — where things live

- **Server state is the source of truth:** pages are Server Components reading
  Prisma directly; mutations are **Server Actions colocated with their route**
  (`src/app/(dashboard)/<feature>/actions.ts`, e.g. products/sales/invoices/
  customers/expenses/admin; `customers/reminder-actions.ts` for reminders).
  API routes under `src/app/api/` exist only where an external caller needs
  them (auth, payments/IPN, portal OTP, cron, export).
- **Domain logic** stays in `src/lib/` (pure, tested) — actions/routes call it,
  never the other way round.
- **Client state is local UI state only** (`useState` in ~25 client components:
  dialogs, POS cart, forms). There is **no global store** (no Zustand/Redux/
  Context) today, and none is needed yet. If shared client state ever grows
  (e.g. a cart shared across routes), put it in a new `src/state/` folder
  (one store file per feature, e.g. `src/state/pos-cart.ts`) — do not scatter
  stores inside components.
- **Seed/demo data:** `prisma/seed.ts` creates the demo shop/accounts.
  Two intentional in-app demo aids exist for testing and must be removed at
  production launch: Quick Access demo logins in `src/app/(auth)/login/page.tsx`
  and demo-customer chips in `src/components/portal/customer-portal-client.tsx`
  (`demoCustomers`). No other fake data lives in components — landing
  "mocks" (`DashboardMock`, `PhoneMock`, mini-POS in `components/landing/`)
  are visual illustrations of the product UI, not data.
- **Rule:** no fake/mock data in components. New demo data goes in
  `prisma/seed.ts`; anything a component displays comes from the DB via its
  page/action, or is clearly a landing illustration.
