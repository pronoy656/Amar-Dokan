# Amar Dokan

**Small-shop management SaaS for Bangladesh — inventory, POS sales, invoices, customer dues (বাকি) and daily reports in one place.**

![Amar Dokan cover](docs/cover.jpg)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql)](https://neon.tech)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![Auth.js](https://img.shields.io/badge/Auth.js-v5-8B5CF6)](https://authjs.dev)

Amar Dokan replaces the paper ledger (খাতা) that most small shops in Bangladesh still depend on. A shopkeeper can track stock, ring up sales at a simple POS, print invoices, and — most importantly — see exactly which customer owes how much বাকি, all from a phone or computer browser. No app install needed.

## Features

- **Point of Sale (POS)** — tap products to build a bill, pick a customer, enter the paid amount and the rest automatically becomes বাকি (due)
- **Atomic checkout** — completing a sale records the sale, generates an invoice, deducts stock and updates the customer's due balance in a single database transaction
- **Inventory management** — product catalog with purchase/selling prices, stock levels, units and low-stock alerts
- **Customer dues (বাকি) tracking** — per-customer outstanding balance, one-tap due collection, last purchase date
- **Invoices** — searchable list with Paid / Partial / Due status, payment recording that syncs the customer's due, and a printable invoice page (print or save as PDF)
- **Expenses** — rent, bills and transport with today / last 7 days / this month totals
- **Live dashboard** — today's sales vs yesterday, stock valuation, low-stock watchlist, total outstanding বাকি, and a 7-day sales-vs-expenses chart, all computed from real data
- **Owner Admin Console** — gross turnover, collection rate, inventory margin estimate, cash-vs-expenses, and shop profile settings
- **Customer Portal** — customers enter their mobile number to see their purchases and outstanding বাকি across shops, no account needed
- **Multi-shop by design** — every query is scoped to the signed-in owner's shop, so one shopkeeper can never see another's data
- **Bangla-first landing page** — violet premium design with feature showcase, customer reviews and an FAQ section

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui (Base UI), Lucide icons |
| Database | PostgreSQL on Neon (raw SQL practice — no BaaS) |
| ORM | Prisma 7 with the `@prisma/adapter-pg` driver adapter |
| Authentication | Auth.js (NextAuth v5), credentials provider, bcrypt password hashing, JWT sessions |
| Validation | Zod on every server action and API route |
| Charts | Recharts |

## How It Works

- **Server-first data flow** — dashboard pages are React Server Components that query PostgreSQL through Prisma; mutations run as Server Actions with Zod validation and path revalidation, so there is no separate API layer to keep in sync
- **Prices are never trusted from the client** — the POS sends only product IDs and quantities; totals are computed from database prices inside the transaction
- **Shop scoping everywhere** — a single `getCurrentShop()` helper resolves the session to the owner's shop and every read/write is filtered by that shop ID
- **Route protection** — `proxy.ts` redirects unauthenticated visitors away from the dashboard to the login page

## Demo Account

After seeding (see below), log in with:

| Email | Password |
|---|---|
| `demo@amardokan.app` | `demo1234` |

The seed creates a demo general store with products, customers, invoices and expenses so every screen has realistic data. The Customer Portal can be tried with the seeded customer phone numbers, e.g. `01811111111`.

## Getting Started

```bash
# 1. Clone and install
git clone https://github.com/pronoy656/Amar-Dokan.git
cd Amar-Dokan
npm install

# 2. Environment variables
cp .env.example .env
# Fill in DATABASE_URL (Neon PostgreSQL) and AUTH_SECRET

# 3. Generate the Prisma client and push the schema
npm run db:generate
npm run db:push

# 4. Seed demo data (optional but recommended)
npm run db:seed

# 5. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — register a new shop or use the demo account above.

## Project Structure

```
src/
  app/
    page.tsx                 Bangla landing page
    (auth)/                  Login and register
    (dashboard)/             Dashboard, POS, products, customers,
                             invoices, expenses, admin console
    portal/                  Public customer portal (phone lookup)
    api/                     Auth.js handler, register, portal, shop settings
  components/                UI components grouped by feature
  lib/
    db.ts                    Prisma client (pg adapter)
    shop.ts                  Session -> shop resolution and scoping
  auth.ts                    Auth.js configuration
  proxy.ts                   Route protection
prisma/
  schema.prisma              User, Shop, Product, Customer, Sale,
                             Invoice, Expense models
  seed.ts                    Demo shop seed data
```

## Roadmap

- [ ] Deploy to Vercel with a public demo
- [ ] OTP verification for the Customer Portal
- [ ] Staff accounts with limited permissions
- [ ] CSV product import
- [ ] SMS due reminders for customers

## Author

**Pronoy Pal** — Frontend Developer, Dhaka, Bangladesh
[GitHub](https://github.com/pronoy656) · [LinkedIn](https://www.linkedin.com/in/pronoy-pal)
