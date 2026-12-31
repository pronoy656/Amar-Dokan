<div align="center">

# 🛍️ Amar Dokan

### Shop accounts, now one click instead of a paper ledger

**Complete management for small shops in Bangladesh — stock, sales, invoices, customer dues (বাকি) and daily reports, all in one place.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql)](https://neon.tech)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![Auth.js](https://img.shields.io/badge/Auth.js-v5-8B5CF6)](https://authjs.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

![Amar Dokan cover](docs/file_0000000017e081fd9a6f4227989d82a4.png)

---

## Why Amar Dokan?

Most small shops in Bangladesh still keep their accounts in a paper ledger (খাতা). Lose the ledger and the accounts are gone, dues never get collected, and stock running out is noticed too late. Amar Dokan turns that ledger digital — everything from a phone or computer browser, no app install needed.

---

## ✨ Features

| Feature | What you can do |
|---|---|
| 🧾 **Point of Sale (POS)** | Tap products to build a bill, pick a customer, enter the paid amount — the rest automatically becomes due (বাকি) |
| 📷 **Barcode Scan in POS** | Scan a product barcode with the phone camera to add it to the bill — no separate scanner hardware needed |
| ⚡ **Atomic Checkout** | One sale records the sale, generates an invoice, deducts stock and updates the customer's due balance in a single database transaction |
| 📦 **Inventory** | Product list with purchase price, selling price, stock levels, units and low-stock alerts |
| 👥 **Due Ledger (বাকি খাতা)** | See exactly how much each customer owes, collect dues in one tap, last purchase date |
| 🧾 **Invoices** | Searchable list with Paid / Partial / Due status, recording a payment auto-updates the customer's due, printable invoice page (print or save as PDF) |
| ↩️ **Item Returns** | Return items from a sale — stock goes back up and the customer's due is adjusted automatically |
| 💸 **Expenses** | Rent, bills, transport — with today / last 7 days / this month totals |
| 📊 **Live Dashboard** | Today's sales vs yesterday, total stock value, low-stock watchlist, total outstanding dues, and a 7-day sales-vs-expenses chart |
| 📈 **Date-range Reports** | Pick any date range to review sales, collections and expenses for that period, and export invoices as a CSV file |
| 🏪 **Owner Admin Console** | Gross turnover, collection rate, inventory margin estimate, cash vs expenses, and shop profile settings |
| 👨‍💼 **Staff Accounts** | Invite staff to help run the shop with role-based access — staff can sell and manage day-to-day work, but cannot open the admin console or billing, and cannot delete records |
| 📱 **Customer Portal** | Customers enter only their mobile number (verified with an SMS OTP) to see their purchases and outstanding dues — no account needed |
| 💳 **Online Payment** | SSLCommerz for Pro subscription (৳499 / 30 days) and due payment from the portal — bKash / Nagad / cards |
| 📩 **Due-recovery Reminders (Pro)** | Send an SMS reminder to customers with outstanding dues, including a link to the portal where they can pay online |
| 🌙 **Nightly Report (Pro)** | A summary of the day's sales, dues and low stock is emailed to the owner every night |
| 🔒 **Multi-shop by design** | Every query is scoped to the signed-in owner's shop — one shopkeeper can never see another's data |
| 🇧🇩 **Bangla-first Landing** | Premium violet design with feature showcase, customer reviews and FAQ |

> **Configuration notes:** Due-recovery SMS reminders and portal OTP need a configured SMS provider (`SMS_PROVIDER` / `SMS_API_URL` / `SMS_API_KEY`). The nightly report needs SMTP configured (`SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` / `SMTP_FROM`) plus an external scheduler that calls the cron endpoint once a night (see `.env.example`).

---

## 🛠️ Tech Stack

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
| Payments | SSLCommerz (bKash / Nagad / Rocket / cards), server-to-server validation |
| Messaging | SMS provider for portal OTP and due reminders; SMTP email for password reset and the nightly report |

---

## ⚙️ How It Works

- **Server-first data flow** — dashboard pages are React Server Components that query PostgreSQL through Prisma; mutations run as Server Actions with Zod validation and path revalidation, so there is no separate API layer to keep in sync
- **Prices are never trusted from the client** — the POS sends only product IDs and quantities; totals are computed from database prices inside the transaction
- **Shop scoping everywhere** — a single `getCurrentShop()` helper resolves the session to the owner's shop and every read/write is filtered by that shop ID
- **Role-based access** — the owner invites staff by email; staff accounts are tied to the owner's shop and are blocked from the admin console, billing and delete actions
- **Returns stay consistent** — returning an item restores stock and reduces the invoice/customer due in the same transaction, so the ledger never drifts
- **Route protection** — `proxy.ts` redirects unauthenticated visitors away from the dashboard to the login page
- **Payments, safely** — both the SSLCommerz callback and IPN verify server-to-server (val_id), check the amount, then confirm; the same payment can never be applied twice
- **Nightly report** — an external scheduler POSTs to `/api/cron/nightly-report` with a bearer secret; the endpoint refuses to run without it

---

## 🚀 Getting Started

```bash
# 1. Clone and install
git clone https://github.com/pronoy656/Amar-Dokan.git
cd Amar-Dokan
npm install

# 2. Environment variables
cp .env.example .env
# Fill in DATABASE_URL (Neon PostgreSQL) and AUTH_SECRET
# SSLCommerz sandbox works with the public test store by default
# Optional: SMS provider (portal OTP + due reminders), SMTP
# (password reset + nightly report) and CRON_SECRET — see .env.example

# 3. Generate the Prisma client and push the schema
npm run db:generate
npm run db:push

# 4. Seed demo data (optional but recommended)
npm run db:seed

# 5. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — register a new shop or sign in with the demo account below.

---

## 👤 Demo Account

After seeding, sign in with:

| Email | Password |
|---|---|
| `demo@amardokan.app` | `demo1234` |

The seed creates a demo general store with products, customers, invoices and expenses so every screen has realistic data. Try the Customer Portal with a seeded customer phone number, e.g. `01811111111`.

---

## 📁 Project Structure

```
src/
  app/
    page.tsx                 Bangla landing page
    (auth)/                  Login and register
    (dashboard)/             Dashboard, POS, products, customers,
                             invoices, expenses, reports, billing,
                             admin console, staff invites
    portal/                  Public customer portal (phone + OTP)
    payment/result/          Payment success / cancelled / failed page
    api/                     Auth.js handler, register, portal,
                             shop settings, SSLCommerz callback & IPN,
                             nightly-report cron
  components/                UI components grouped by feature
  lib/
    db.ts                    Prisma client (pg adapter)
    shop.ts                  Session -> shop resolution and scoping
    payments.ts              Pro plan, payment helpers
    sslcommerz.ts            SSLCommerz gateway client
  auth.ts                    Auth.js configuration
  proxy.ts                   Route protection
prisma/
  schema.prisma              User, Shop, Product, Customer, Sale,
                             Invoice, Expense, Payment, StaffInvite,
                             SaleReturn, ReminderLog models
  seed.ts                    Demo shop seed data
```

---

## 📌 Project Status (December 2026)

- **Live:** [amar-dokan-amber.vercel.app](https://amar-dokan-amber.vercel.app) — installable as a PWA
- **Quality:** 169 automated tests, with GitHub Actions CI on Node 20 and 22 plus a production build
- **Companion app:** the Flutter UI lives in [pronoy656/amar-dokan-app](https://github.com/pronoy656/amar-dokan-app) (UI-first with mock data; API connection is next)
- **Architecture notes:** see [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- **Before a real production launch:** configure SMS/SMTP providers, rotate demo credentials, and remove the testing Quick Access accounts

---

## 🗺️ Roadmap

- [x] Deploy to Vercel with a public demo — [amar-dokan-amber.vercel.app](https://amar-dokan-amber.vercel.app)
- [ ] **Owner WhatsApp report** — nightly summary on WhatsApp as well as email (Pro)
- [ ] Staff audit log
- [ ] Per-product profit report
- [ ] CSV product import

---

## 👨‍💻 Author

**Pronoy Pal** — Frontend Developer, Dhaka, Bangladesh
[GitHub](https://github.com/pronoy656) · [LinkedIn](https://www.linkedin.com/in/pronoy-pal)
