# 🇪🇹 Ethio Gebeya — Enterprise Multi-Vendor E-Commerce Platform

Welcome to **Ethio Gebeya**, a modern, full-stack, enterprise-grade multi-vendor marketplace tailored for the Ethiopian market. This project enables merchants to sell products, customers to buy items with localized payment gateways (Chapa & Telebirr), and logistics teams to manage end-to-end deliveries.

---

## 🏗️ Architecture & Tech Stack

This project is built using a modern **Monorepo** architecture powered by [Turborepo](https://turbo.build/). It splits the codebase into distinct apps and shared packages for maximum scalability.

### **1. Frontend (Next.js 14)**
- **Location:** `apps/web`
- **Tech:** Next.js (App Router), React, Tailwind CSS, Lucide React (Icons), Axios.
- **Purpose:** Serves the dynamic user interfaces for Buyers (Catalog, Checkout, Profile), Sellers (Inventory Management), Logistics (Fleet Dispatch), and Admins (Governance). It uses a sleek "glassmorphism" design system.

### **2. Backend API (NestJS)**
- **Location:** `apps/api`
- **Tech:** NestJS, TypeScript, Jest (for testing).
- **Purpose:** A modular REST API built with NestJS for JWT authentication, role-based access, order management, and payment-provider verification.

### **3. Database Layer (Prisma & PostgreSQL)**
- **Location:** `packages/database`
- **Tech:** Prisma ORM, PostgreSQL.
- **Purpose:** Centralized database schema defining over 15 related tables (`User`, `Store`, `Product`, `Order`, `Payment`, etc.). It acts as a shared package that the NestJS API imports.

---

## 🚀 Key Platform Features

| Module | Description |
| :--- | :--- |
| **Authentication & RBAC** | JWT-based auth with strict roles (`SUPER_ADMIN`, `ADMIN`, `SELLER`, `BUYER`, `LOGISTICS`). |
| **Multi-Vendor Ecosystem** | Administrators provision seller accounts and pending stores; only verified, active sellers can manage inventory and fulfillment. |
| **Product Catalog** | Support for product variants (e.g., sizes, colors), categories, brands, and customer reviews/ratings. |
| **Orders & Checkout** | End-to-end cart checkout. Buyers can save their delivery addresses and use promotional discount coupons. |
| **Localized Payments** | Chapa checkout and server-side verification require valid merchant credentials. Telebirr is disabled until its official merchant integration is configured; unconfigured gateways fail closed. |
| **Customer Wishlist** | Users can save favorite products to their wishlist for future purchase. |
| **Logistics Fleet Operations** | A dispatch portal to manage shipments across Sub-Cities and Woredas, transitioning statuses from `PROCESSING` ➔ `SHIPPED` ➔ `DELIVERED`. |
| **System Governance & Audit** | Role-protected admin dashboards to provision sellers, approve stores, inspect analytics, and review audit events. |

---

## 📂 Project Directory Structure

```text
ethio-gebeya/
├── apps/
│   ├── api/                   # NestJS Backend Application
│   │   ├── src/modules/       # Feature modules (auth, products, orders, seller, etc.)
│   │   ├── src/common/        # Guards, decorators, and interceptors
│   │   └── src/app.module.ts  # Root backend module
│   │
│   └── web/                   # Next.js Frontend Application
│       ├── src/app/           # Next.js App Router Pages (login, products, checkout, etc.)
│       ├── src/components/    # Reusable React components
│       └── src/lib/api.ts     # Axios API client for connecting to the backend
│
├── packages/
│   └── database/              # Shared Prisma Database Package
│       ├── prisma/            # Prisma Schema & Database Seeder script
│       └── index.ts           # Exports the Prisma Client to the workspace
│
├── docker-compose.yml         # Defines PostgreSQL and Redis instances for local dev
├── package.json               # Root workspace configuration
└── turbo.json                 # Turborepo build pipeline orchestration
```

---

## 🛠️ How to Learn and Understand the Flow

If you want to understand how a specific feature works, follow this mental model of how data travels through the stack:

### **Example Flow: Adding a Product to a Wishlist**

1. **The User Interface (Next.js)**: 
   The user clicks the "Heart" icon on a product in `apps/web/src/components/ProductGrid.tsx`.
2. **The API Client**: 
   The Next.js frontend uses `api.post('/wishlist', { productId })` (found in `apps/web/src/lib/api.ts`), automatically attaching the user's JWT token to the request.
3. **The API Controller (NestJS)**: 
   The request hits `apps/api/src/modules/wishlist/wishlist.controller.ts`. The `@UseGuards(JwtAuthGuard)` decorator verifies the token, and the controller routes the request to the Service.
4. **The API Service (Business Logic)**: 
   Inside `wishlist.service.ts`, the code ensures the product exists and prevents duplicate wishlist entries.
5. **The Database (Prisma)**: 
   The service uses `prisma.wishlist.create({...})` (from `packages/database`) to securely save the record into the PostgreSQL database.

---

## 💻 Getting Started (Local Development)

Follow these steps to run the platform on your own machine.

### 1. Prerequisites
- **Node.js** (v18+)
- **pnpm** (Package manager used for this monorepo)
- **Docker** (To run PostgreSQL easily)

### 2. Start the Database
From the root directory, spin up PostgreSQL using Docker:
```bash
docker compose up -d
```

### 3. Setup Environment Variables
Copy `.env.example` to `.env`, configure `DATABASE_URL`, and replace both JWT secret placeholders with different random secrets of at least 32 characters. If ports 5432 or 6379 are already in use, choose available host ports with `POSTGRES_HOST_PORT` and `REDIS_HOST_PORT`, and update `DATABASE_URL` to use the PostgreSQL host port:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ethio_gebaya?schema=public"
POSTGRES_HOST_PORT=5432
REDIS_HOST_PORT=6379
JWT_SECRET="replace-with-a-random-secret-at-least-32-characters"
JWT_REFRESH_SECRET="replace-with-a-different-random-secret-at-least-32-characters"
```

### 4. Push Schema and Seed Database
Navigate to the database package to construct your tables and fill them with sample data (mock products, stores, users):
```bash
cd packages/database
pnpm prisma db push
pnpm prisma db seed
cd ../../
```

### 5. Install & Run the Platform
Install all dependencies for the workspace and run the development servers (which uses Turborepo to run Next.js and NestJS simultaneously):
```bash
pnpm install
pnpm dev
```

- **Frontend Application**: `http://localhost:3000`
- **Backend API & Swagger Docs**: `http://localhost:4000/docs`

---

## ✅ Implemented Marketplace Workflows

The storefront now uses the NestJS API instead of static page data for the core buyer journey:

1. Browse the active product catalog and open product variants.
2. Register or sign in with JWT-backed authentication.
3. Keep cart contents across page reloads in browser storage.
4. Submit a delivery address and coupon code at checkout.
5. Create an authenticated order whose prices, stock, discount, delivery fee, and store ownership are revalidated by the API.
6. Initiate payment for an order owned by the signed-in buyer. Chapa is available only when configured; Telebirr remains disabled until its official integration is complete.
7. View live order history, payment state, item totals, delivery address, and fulfillment progress.

Seller and operations workflows are also connected to the API:

1. Public registration always creates a buyer; seller and administrator roles cannot be selected during registration.
2. Administrators create seller accounts and pending stores at `/admin/sellers`. The generated initial password is shown once in that session for secure handoff.
3. Administrators verify or suspend a store. Seller inventory and fulfillment actions remain blocked unless the store is active.
4. Sellers manage their own products, stock, and order handoff at `/seller/dashboard`.
5. Logistics and administrator roles manage live shipments at `/logistics/dashboard`; shipment status transitions are validated by the API.

For local seeded data, the buyer demo account is:

```text
Email: buyer1@ethiogebeya.com
Password: password123
```

The local-only seeded administrator is `admin@ethiogebaya.com` with password `password123`. Never use seeded credentials in a deployed environment. Sample-data seeding is blocked when `NODE_ENV=production`.

The browser API base URL is configured with `NEXT_PUBLIC_API_URL`. The default is `http://localhost:4000`.

### Payment and secret configuration

Copy `.env.example` to `.env` for local development and replace both JWT secret placeholders with different random secrets of at least 32 characters. Production startup rejects missing or placeholder JWT secrets. A valid `CHAPA_SECRET_KEY` is required to enable Chapa; Telebirr is intentionally unavailable until its official merchant protocol is implemented and verified. Do not configure production payment credentials from this repository's example values.

### Verification commands

```bash
pnpm --filter @ethio-gebaya/api build
pnpm --filter @ethio-gebaya/api test -- --runInBand
pnpm --filter @ethio-gebaya/web build
```

### Important production note

The repository is not production-launch certified. Before accepting real payments, run Chapa sandbox and production verification with merchant credentials, add provider callback/signature handling and payment/order idempotency, add inventory reservation expiry and failed-payment compensation, move browser tokens to secure HTTP-only cookies, add browser end-to-end tests, and configure deployment observability, backups, and operational alerts.

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for system boundaries and the next production milestones.

---
*Built with modern architecture for the future of Ethiopian E-commerce.*
