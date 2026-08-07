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
- **Purpose:** A highly modular REST API built with NestJS. It contains 12+ custom modules handling all business logic, from JWT Authentication and Role-Based Access Control (RBAC) to complex Order Management and Payment webhooks.

### **3. Database Layer (Prisma & PostgreSQL)**
- **Location:** `packages/database`
- **Tech:** Prisma ORM, PostgreSQL.
- **Purpose:** Centralized database schema defining over 15 related tables (`User`, `Store`, `Product`, `Order`, `Payment`, etc.). It acts as a shared package that the NestJS API imports.

---

## 🚀 Key Platform Features

| Module | Description |
| :--- | :--- |
| **Authentication & RBAC** | JWT-based auth with strict roles (`SUPER_ADMIN`, `ADMIN`, `SELLER`, `BUYER`, `LOGISTICS`). |
| **Multi-Vendor Ecosystem** | Sellers can apply for a store (KYC verification), manage inventory, update stock levels, and track store-specific revenue. |
| **Product Catalog** | Support for product variants (e.g., sizes, colors), categories, brands, and customer reviews/ratings. |
| **Orders & Checkout** | End-to-end cart checkout. Buyers can save their delivery addresses and use promotional discount coupons. |
| **Localized Payments** | Integrations ready for Ethiopian fintech giants **Telebirr** and **Chapa**. |
| **Customer Wishlist** | Users can save favorite products to their wishlist for future purchase. |
| **Logistics Fleet Operations** | A dispatch portal to manage shipments across Sub-Cities and Woredas, transitioning statuses from `PROCESSING` ➔ `SHIPPED` ➔ `DELIVERED`. |
| **System Governance & Audit** | Secure admin dashboards to approve stores, monitor payouts, and a tamper-proof Audit Log recording system events. |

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
Create a `.env` file in the root directory (copy from `.env.example` if available) and ensure you have the `DATABASE_URL` configured:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ethio_gebaya?schema=public"
JWT_SECRET="your-super-secret-key"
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

## ✅ Implemented Customer Commerce Flow (Phase 1)

The storefront now uses the NestJS API instead of static page data for the core buyer journey:

1. Browse the active product catalog and open product variants.
2. Register or sign in with JWT-backed authentication.
3. Keep cart contents across page reloads in browser storage.
4. Submit a delivery address and coupon code at checkout.
5. Create an authenticated order whose prices, stock, discount, delivery fee, and store ownership are revalidated by the API.
6. Initiate Chapa or Telebirr payment for an order owned by the signed-in buyer.
7. View live order history, payment state, item totals, delivery address, and fulfillment progress.

For local seeded data, the buyer demo account is:

```text
Email: buyer1@ethiogebeya.com
Password: password123
```

The browser API base URL is configured with `NEXT_PUBLIC_API_URL`. The default is `http://localhost:4000`.

### Verification commands

```bash
pnpm --filter @ethio-gebaya/api build
pnpm --filter @ethio-gebaya/api test -- --runInBand
pnpm --filter @ethio-gebaya/web build
```

### Important production note

Phase 1 provides a tested vertical customer-commerce slice, not final production launch certification. Before accepting real payments, complete provider credential setup and signature verification, move refresh-token handling to secure HTTP-only cookies, add reservation/idempotency controls around inventory and payment callbacks, add browser end-to-end tests, and complete seller/admin/logistics UI integration and deployment observability.

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for system boundaries and the next production milestones.

---
*Built with modern architecture for the future of Ethiopian E-commerce.*
