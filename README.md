# Nike Store — Full-Stack E-Commerce Platform

An e-commerce application with a customer storefront, an admin dashboard and a Gemini-powered shopping assistant.

**Live demo:** https://nike-store-fullstack.vercel.app

> Educational portfolio project. Not affiliated with or endorsed by Nike, Inc. Payment is simulated; do not enter real payment data.

## Features

- **Storefront:** search, category and gender filtering, cart, favorites, coupons, reviews
- **Orders:** map-based checkout (Leaflet), order history, return requests
- **Admin dashboard:** products and archive, sizes and stock, discounts and discount log, coupons, orders, returns, users, pagination rules
- **AI assistant:** understands Arabic or English requests and suggests products from the database

## Engineering Highlights

- **No overselling:** order creation runs in a transaction with conditional stock decrements (`409` when stock is insufficient).
- **Idempotent orders:** an `Idempotency-Key` header prevents duplicates on retries.
- **Server-side pricing:** totals and coupons are computed on the server; `priceAtPurchase` is stored per item.
- **Versioned caching:** public product listings are cached in Upstash Redis and invalidated by bumping a version key.
- **Rate limiting:** sliding-window limits on product listing, order creation and coupon requests.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Chakra UI v3, Tailwind CSS v4, TanStack React Query, React Hook Form, Axios, Leaflet, UploadThing |
| Backend & Database | Next.js API Routes, Prisma ORM, MySQL 8.0, Zod |
| Auth, Caching & AI | NextAuth v4 (Google), Upstash Redis, Upstash Ratelimit, Google Gemini (`@google/genai`, `gemini-3.5-flash-lite`) |
| DevOps & Deployment | Docker (multi-stage), Docker Compose, Vercel |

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
