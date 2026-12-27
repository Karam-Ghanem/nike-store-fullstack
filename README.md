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
```

## Database Schema

```mermaid
erDiagram
    User ||--o{ cart : has
    User ||--o{ favorite : saves
    User ||--o{ Order : places
    User ||--o{ returnRequest : submits
    User ||--o| review : writes
    User |o--o{ coupon : owns
    coupon |o--o{ User : "active for"
    product ||--o{ productstock : "stocked as"
    size ||--o{ productstock : "sized as"
    product ||--o{ cart : in
    productstock ||--o{ cart : selected
    product ||--o{ favorite : in
    Order ||--o{ OrderItem : contains
    product ||--o{ OrderItem : sold
    productstock ||--o{ OrderItem : from
    Order ||--o{ returnRequest : has
    discountProcess |o--o{ product : discounts
```

| Table | Purpose | Key indexes and constraints |
|---|---|---|
| `product` | Catalog | `(isArchived, createdAt)`, `(category, gender)`, `discountProcessId` |
| `productstock` | Quantity per size | unique `(productId, sizeId)`, `sizeId` |
| `size` | Sizes | unique `value` |
| `cart` | Cart items | unique `(userId, productStockId)` |
| `favorite` | Favorites | unique `(userId, productId)` |
| `Order` | Orders | unique `idempotencyKey`, `(userId, createdAt)`, `(status, createdAt)` |
| `OrderItem` | Purchased items | `orderId`, `productId`, `productStockId` |
| `returnRequest` | Returns | `orderId`, `(userId, requestStatus)` |
| `coupon` | Coupons | unique `couponValue`, `userId` |
| `review` | One review per user | unique `userId`, `(isShowed, createdAt)` |
| `discountProcess` | Discount campaigns | unique `(discountType, category)` |
| `pagination` | Page sizes | unique `paginationOn` |
| `User` | Accounts and roles | unique `email`, `activeCouponId` |

## Getting Started

You need Google OAuth credentials, an Upstash Redis database, an UploadThing token and (optionally) a Gemini API key. In Google Cloud, add this redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

```bash
git clone https://github.com/Karam-Ghanem/nike-store-fullstack.git
cd nike-store-fullstack
cp .env.example .env   # then fill in your values
```

### Option 1: Docker Compose

```bash
docker compose up --build
```

`docker-entrypoint.sh` automatically runs `prisma db push`, then `prisma/seed.ts`, then `node server.js`. Open http://localhost:3000. MySQL is exposed on host port `3307`.

The demo role switcher is enabled by default in the Docker build. Set `NEXT_PUBLIC_DEMO_MODE=false` and rebuild before any public deployment.

### Option 2: Local development

Requires Node.js 20+ and a running MySQL 8.0 server. Set `DATABASE_URL` in `.env` first.

```bash
npm install
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

The seed adds sizes (39–44), pagination rules and 100 sample products with stock.

## Environment Variables

| Variable | Used for |
|---|---|
| `DATABASE_URL` | MySQL connection (set automatically by Docker Compose) |
| `NEXTAUTH_URL`, `NEXTAUTH_SECRET` | NextAuth |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Caching and rate limiting |
| `UPLOADTHING_TOKEN` | Image uploads |
| `GEMINI_API_KEY` | Shopping assistant |
| `NEXT_PUBLIC_DEMO_MODE` | Demo role switcher (read at build time) |

## API Overview

| Route | Purpose |
|---|---|
| `/api/products` | Product listing, search and management |
| `/api/order` | Create and list orders |
| `/api/cart` | Shopping cart |
| `/api/favorite` | Favorites |
| `/api/coupon` | Coupons |
| `/api/discounts` | Discount campaigns |
| `/api/returnRequest` | Return requests |
| `/api/review` | Reviews |
| `/api/ai/shopping-assistant` | AI product recommendations |
| `/api/demo/switch-role` | Toggle your own role (demo mode only) |

## Trying the Admin Dashboard

With `NEXT_PUBLIC_DEMO_MODE="true"`, a signed-in user can switch between `USER` and `SUPERUSER` using the role switcher in the header. This is for demonstration only: it gives any signed-in visitor admin-level access.

## Deployment

The app is deployed on **Vercel** and is also containerized with Docker, using Next.js `output: "standalone"` and a non-root `nextjs` user.

## License

Proprietary, All Rights Reserved. See [LICENSE](./LICENSE).

## Author

**Karam Ghanem** — [GitHub](https://github.com/Karam-Ghanem) · [LinkedIn](https://www.linkedin.com/in/karam-ghanem-5a032322b) · [Portfolio](https://karam-ghanem-portfolio.vercel.app)
