# Nike Store — Full-Stack E-Commerce Platform

An e-commerce application with a customer storefront, an admin dashboard and a Gemini-powered shopping assistant[cite: 2].

**Live demo:** https://nike-store-fullstack.vercel.app[cite: 2, 3]

> Educational portfolio project. Not affiliated with or endorsed by Nike, Inc. Payment is simulated; do not enter real payment data[cite: 2].

## Screenshots

### Home

![Home](docs/screenshots/home.png)[cite: 3]

### Products

![Products](docs/screenshots/products.png)[cite: 3]

### Cart

![Cart](docs/screenshots/cart.png)[cite: 3]

### Admin Dashboard

![Admin Dashboard](docs/screenshots/dashboard.png)[cite: 3]

## Features

- **Storefront:** search, category and gender filtering, cart, favorites, coupons, reviews[cite: 2]
- **Orders:** map-based checkout (Leaflet), order history, return requests[cite: 2]
- **Admin dashboard:** products and archive, sizes and stock, discounts and discount log, coupons, orders, returns, users, pagination rules[cite: 2]
- **AI assistant:** understands Arabic or English requests and suggests products from the database[cite: 2]

## Engineering Highlights

- **No overselling:** order creation runs in a transaction with conditional stock decrements (`409` when stock is insufficient)[cite: 2].
- **Idempotent orders:** an `Idempotency-Key` header prevents duplicates on retries[cite: 2].
- **Server-side pricing:** totals and coupons are computed on the server; `priceAtPurchase` is stored per item[cite: 2].
- **Versioned caching:** public product listings are cached in Upstash Redis and invalidated by bumping a version key[cite: 2].
- **Rate limiting:** sliding-window limits on product listing, order creation and coupon requests[cite: 2].

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Chakra UI v3, Tailwind CSS v4, TanStack React Query, React Hook Form, Axios, Leaflet, UploadThing[cite: 2] |
| Backend & Database | Next.js API Routes, Prisma ORM, MySQL 8.0, Zod[cite: 2] |
| Auth, Caching & AI | NextAuth v4 (Google), Upstash Redis, Upstash Ratelimit, Google Gemini (`@google/genai`, `gemini-3.5-flash-lite`)[cite: 2] |
| DevOps & Deployment | Docker (multi-stage), Docker Compose, Vercel[cite: 2] |

## Project Structure

```text
├── app/              # Pages, UI components and API routes (app/api)
│   └── auth/         # NextAuth configuration
├── components/       # Shared UI primitives (ui/)
├── lib/              # Redis cache, rate limiting, Gemini client
├── prisma/           # Schema, migrations, seed script, Prisma client
├── middleware.ts     # Route protection (login and dashboard roles)
├── Dockerfile
└── docker-compose.yml
