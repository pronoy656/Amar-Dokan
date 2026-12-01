<div align="center">

# 🏪 Amar Dokan

**A web-based management system for small shops in Bangladesh — inventory, sales, invoices, customer dues and reports in one place.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql)](https://neon.tech)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)

</div>

---

## ✨ Features

- 📦 **Product & Inventory Management** — catalog, stock levels and low-stock alerts
- 🛒 **Sales Entry** — record sales with automatic stock deduction
- 🧾 **Invoices** — create invoices, download PDF, track paid / due status
- 👥 **Customer Dues (বাকি)** — per-customer due tracking
- 📊 **Dashboard** — today's sales, stock value and 7-day sales charts
- 🔐 **Authentication** — credentials login with role-based access (owner / staff)
- 🌐 **Bilingual UI** — বাংলা + English

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, shadcn/ui |
| Database | PostgreSQL (Neon) |
| ORM | Prisma 7 |
| Auth | Auth.js (NextAuth v5) |
| Data fetching | TanStack Query |
| Forms | React Hook Form + Zod |
| Charts | Recharts |

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env
# Fill in DATABASE_URL (Neon PostgreSQL) and AUTH_SECRET

# 3. Generate Prisma client and push the schema
npm run db:generate
npm run db:push

# 4. Seed demo data (optional)
npm run db:seed

# 5. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🗄️ Database

Schema lives in `prisma/schema.prisma`. Useful commands:

```bash
npm run db:studio    # visual database browser
npm run db:migrate   # create a migration
npm run db:seed      # demo shop, products and customers
```

**Demo account** (after seeding): `demo@amardokan.app` / `demo1234`

## 🗺️ Roadmap

- [x] Project setup, database schema, authentication
- [ ] Products CRUD with search and stock updates
- [ ] Sales entry with automatic stock deduction
- [ ] Invoices with PDF download and due tracking
- [ ] Dashboard charts and reports
- [ ] Staff role, expense module, monthly profit report

---

Built by [Pronoy Pal](https://github.com/pronoy656) — Frontend Developer, Dhaka.
