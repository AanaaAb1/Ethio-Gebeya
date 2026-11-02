# 🏛️ Ethio Gebeya — Deep Dive Architecture & System Design

This document is designed to give you a deeper technical understanding of how **Ethio Gebeya** is built. If the `README.md` is the "What" and the "How to run", this file is the **"How it works under the hood."**

---

## 1. The Monorepo (Turborepo)

The project is structured as a **Monorepo** using Turborepo. A monorepo means that multiple applications and shared libraries are stored in a single Git repository.

### Why a Monorepo?
- **Shared Code**: Both the Next.js frontend and NestJS backend need to understand the database structure. Instead of duplicating the database code, they both import the shared `@ethio-gebaya/database` package.
- **Unified Build**: Turborepo understands the dependency graph. When you run `pnpm build`, it knows it must build the database package *before* it can build the API or the Frontend.

---

## 2. The Database Schema (Prisma)

The core of any enterprise application is its data layer. We use **Prisma** as our ORM (Object-Relational Mapper) to interact with PostgreSQL.

### Entity Relationship (ER) Overview
Here is a high-level view of how the core tables connect:

```mermaid
erDiagram
    USER ||--o{ STORE : owns
    USER ||--o{ ORDER : "places (as Buyer)"
    USER ||--o{ ADDRESS : "has delivery"
    
    STORE ||--o{ PRODUCT : sells
    STORE ||--o{ ORDER : receives
    
    PRODUCT ||--o{ PRODUCT_VARIANT : "has variations (Size/Color)"
    PRODUCT ||--o{ REVIEW : receives
    
    ORDER ||--o{ ORDER_ITEM : contains
    ORDER ||--o{ PAYMENT : has
    
    ORDER_ITEM }o--|| PRODUCT : references
```

### Key Models Explained:
1. **User & Roles**: Public registration always creates a `BUYER`. Only administrators can provision sellers; each new seller is paired with a `PENDING_VERIFICATION` store. Admin and seller APIs enforce JWT role checks, and listing/fulfillment operations require an `ACTIVE` store.
2. **Store vs. Product**: A `Store` acts as a merchant (e.g., "Merkato Hub"). Products belong to Stores. This is what makes the platform a **Multi-Vendor** marketplace.
3. **Order & OrderItem**: An `Order` tracks the total amount and delivery status (`PROCESSING`, `SHIPPED`, `DELIVERED`). `OrderItem` tracks the specific products purchased.

---

## 3. The Backend API (NestJS)

NestJS forces a highly structured, scalable architecture based on **Modules**, **Controllers**, and **Services**.

### The Module Structure
Every feature has its own folder inside `apps/api/src/modules/`. For example, the `OrdersModule`:
- **`orders.controller.ts`**: Handles the incoming HTTP Requests (e.g., `POST /orders`). It defines the routes and validates incoming data using DTOs (Data Transfer Objects).
- **`orders.service.ts`**: Contains the complex business logic. It takes the validated data from the controller, interacts with Prisma (Database), calculates totals, and returns the result.
- **`orders.module.ts`**: Wires the Controller and Service together.

### Security: Guards & Roles
To protect sensitive endpoints, the backend uses **Guards** and a global request throttle.
- **`JwtAuthGuard`**: Checks if the request header contains a valid JWT (JSON Web Token). If missing or expired, the request is rejected with a `401 Unauthorized`.
- **`RolesGuard`**: Checks that the authenticated user has the required role. Seller product creation uses the seller-scoped API and verifies store ownership; administrative product operations require an admin role.

Public product and store reads expose only active listings. Admin, seller, logistics, user, and buyer-only operations require authenticated roles. Chapa payment verification queries the provider and checks the returned amount/currency before confirming an order; Telebirr must remain unavailable until its official merchant integration is implemented.

---

## 4. The Frontend (Next.js App Router)

The frontend leverages the latest **Next.js 14 App Router** (`apps/web/src/app`). 

### Page Routing
Folders inside `src/app/` automatically become routes in the browser:
- `src/app/page.tsx` ➔ `http://localhost:3000/` (Homepage)
- `src/app/login/page.tsx` ➔ `http://localhost:3000/login`
- `src/app/seller/dashboard/page.tsx` ➔ `http://localhost:3000/seller/dashboard`

### Server Components vs. Client Components
- **`'use client'`**: Notice that files like `ProductGrid.tsx` and `login/page.tsx` have `'use client'` at the very top. This tells Next.js that these components require browser features (like `useState`, `useEffect`, or clicking buttons).
- **API Communication**: The frontend uses the shared `fetch` client in `src/lib/api.ts`. It attaches the JWT from browser storage to authenticated requests.

---

## 5. The End-to-End Checkout Flow

To tie it all together, here is what happens when a user buys a product:

```mermaid
sequenceDiagram
    participant Buyer (Next.js)
    participant API (NestJS)
    participant Payment Gateway (Chapa)
    participant DB (Prisma)

    Buyer (Next.js)->>API (NestJS): POST /orders (Cart items & Address)
    API (NestJS)->>DB (Prisma): Verify product stock & create Order (PENDING)
    API (NestJS)-->>Buyer (Next.js): Returns Order ID
    
    Buyer (Next.js)->>API (NestJS): POST /payments/initiate (Telebirr/Chapa)
    API (NestJS)->>Payment Gateway (Chapa): Request Payment URL
    Payment Gateway (Chapa)-->>API (NestJS): Payment URL
    API (NestJS)-->>Buyer (Next.js): Redirects user to pay
    
    Buyer (Next.js)->>API (NestJS): GET payment verification after provider return
    API (NestJS)->>DB (Prisma): Confirm order after matching amount and currency
```

## Summary
By separating concerns—Prisma handles data, NestJS handles rules and security, and Next.js handles user experience—Ethio Gebeya is capable of scaling to support thousands of concurrent buyers and sellers!
