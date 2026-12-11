<div align="center">

# 🛍️ Amar Dokan

### দোকানের হিসাব, এখন খাতার বদলে এক ক্লিকে

**বাংলাদেশের ছোট দোকানের জন্য সম্পূর্ণ ব্যবস্থাপনা — স্টক, বিক্রি, ইনভয়েস, বাকি আর দৈনিক হিসাব, সব এক জায়গায়।**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?logo=postgresql)](https://neon.tech)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma)](https://www.prisma.io)
[![Auth.js](https://img.shields.io/badge/Auth.js-v5-8B5CF6)](https://authjs.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

![Amar Dokan cover](docs/cover.jpg)

---

## কেন Amar Dokan?

বাংলাদেশের বেশিরভাগ ছোট দোকান এখনো কাগজের খাতায় হিসাব রাখে। খাতা হারালে হিসাব হারায়, বাকি আদায় হয় না, স্টক শেষ হলে টের পাওয়া যায় দেরিতে। Amar Dokan সেই খাতাটাকে ডিজিটাল করে — ফোন বা কম্পিউটারের ব্রাউজার থেকেই সব হিসাব, কোনো অ্যাপ ইনস্টল করতে হয় না।

---

## ✨ Features

| Feature | যা করতে পারবেন |
|---|---|
| 🧾 **Point of Sale (POS)** | পণ্য ট্যাপ করে বিল বানান, কাস্টমার বাছুন, পেমেন্ট লিখুন — বাকিটা নিজে নিজে বাকি (due) হয়ে যাবে |
| ⚡ **Atomic Checkout** | এক বিক্রিতে sale, invoice, স্টক কমানো আর কাস্টমারের বাকি — সব এক database transaction-এ |
| 📦 **Inventory** | কেনা দাম / বিক্রি দাম, স্টক, ইউনিট আর low-stock alert সহ পণ্যের তালিকা |
| 👥 **বাকি খাতা** | কোন কাস্টমারের কত বাকি, এক ক্লিকে বাকি আদায়, শেষ কেনার তারিখ |
| 🧾 **Invoices** | Paid / Partial / Due status সহ খোঁজা যায় এমন তালিকা, payment record করলে কাস্টমারের বাকি auto update, print / PDF save |
| 💸 **Expenses** | ভাড়া, বিল, যাতায়াত — আজ / গত ৭ দিন / এই মাসের হিসাব |
| 📊 **Live Dashboard** | আজকের বিক্রি বনাম গতকাল, স্টকের মোট মূল্য, low-stock তালিকা, মোট বাকি, ৭ দিনের বিক্রি বনাম খরচের চার্ট |
| 🏪 **Owner Admin Console** | মোট turnover, collection rate, inventory margin, cash বনাম খরচ, দোকানের সেটিংস |
| 📱 **Customer Portal** | কাস্টমার শুধু মোবাইল নম্বর দিয়েই নিজের কেনাকাটা আর বাকি দেখতে পারে — অ্যাকাউন্ট লাগে না |
| 💳 **Online Payment** | SSLCommerz দিয়ে Pro subscription (৳৪৯৯/৩০ দিন) আর portal থেকে বাকি পরিশোধ — bKash / Nagad / কার্ড |
| 🔒 **Multi-shop by design** | প্রতিটা query সাইন-ইন করা মালিকের দোকানে সীমাবদ্ধ — এক দোকানদার আরেকজনের ডেটা দেখতে পারে না |
| 🇧🇩 **Bangla-first Landing** | প্রিমিয়াম violet ডিজাইন, feature showcase, কাস্টমার রিভিউ আর FAQ |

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

---

## ⚙️ How It Works

- **Server-first data flow** — dashboard পেজগুলো React Server Component, Prisma দিয়ে সরাসরি PostgreSQL query করে; mutation গুলো Zod validation সহ Server Action — আলাদা API layer নেই
- **Prices are never trusted from the client** — POS শুধু product ID আর quantity পাঠায়; মোট হিসাব database-এর দাম দিয়ে transaction-এর ভেতরে হয়
- **Shop scoping everywhere** — একটাই `getCurrentShop()` helper session থেকে মালিকের দোকান বের করে, প্রতিটা read/write সেই shop ID দিয়ে filter হয়
- **Route protection** — `proxy.ts` লগইন ছাড়া dashboard-এ ঢুকতে দেয় না, সরাসরি login পেজে পাঠায়
- **Payments, safely** — SSLCommerz callback আর IPN দুটোই server-to-server validation (val_id) করে, amount মিলিয়ে তারপর confirm করে; একই payment দুইবার apply হয় না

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

# 3. Generate the Prisma client and push the schema
npm run db:generate
npm run db:push

# 4. Seed demo data (optional but recommended)
npm run db:seed

# 5. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — নতুন দোকান register করুন অথবা নিচের demo account দিয়ে ঢুকুন।

---

## 👤 Demo Account

Seed চালানোর পর লগইন করুন:

| Email | Password |
|---|---|
| `demo@amardokan.app` | `demo1234` |

Seed-এ একটা demo general store তৈরি হয় — পণ্য, কাস্টমার, invoice আর খরচ সহ, যাতে প্রতিটা স্ক্রিনে বাস্তব ডেটা থাকে। Customer Portal ট্রাই করতে seeded কাস্টমার নম্বর ব্যবহার করুন, যেমন `01811111111`।

---

## 📁 Project Structure

```
src/
  app/
    page.tsx                 Bangla landing page
    (auth)/                  Login and register
    (dashboard)/             Dashboard, POS, products, customers,
                             invoices, expenses, billing, admin console
    portal/                  Public customer portal (phone lookup)
    payment/result/          Payment success / cancelled / failed page
    api/                     Auth.js handler, register, portal,
                             shop settings, SSLCommerz callback & IPN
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
                             Invoice, Expense, Payment models
  seed.ts                    Demo shop seed data
```

---

## 🗺️ Roadmap

- [ ] Deploy to Vercel with a public demo
- [ ] **বাকি আদায় reminder** — বাকি থাকা কাস্টমারকে SMS / WhatsApp reminder, payment link সহ (Pro)
- [ ] **মালিকের WhatsApp report** — প্রতিদিন রাতে বিক্রি, বাকি আর low-stock সারাংশ (Pro)
- [ ] OTP verification for the Customer Portal
- [ ] Staff accounts with limited permissions and audit log
- [ ] Per-product profit report
- [ ] CSV product import

---

## 👨‍💻 Author

**Pronoy Pal** — Frontend Developer, Dhaka, Bangladesh
[GitHub](https://github.com/pronoy656) · [LinkedIn](https://www.linkedin.com/in/pronoy-pal)
