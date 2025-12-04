# Restaurant Management App - Technical Architecture Document

**Version**: 1.0
**Last Updated**: 2025-12-04
**Author**: The Architect 🏗️ (Justice League)

---

## 1. System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                               │
├─────────────────────────────────────────────────────────────────────┤
│  Next.js 15 Frontend (React 19 + TypeScript)                        │
│  ├─ App Router (RSC + Client Components)                            │
│  ├─ Tailwind CSS (Responsive UI)                                    │
│  ├─ React Query (State Management)                                  │
│  └─ WebSocket Client (Real-time Updates)                            │
└──────────────────┬──────────────────────────────────────────────────┘
                   │ HTTPS / WSS
┌──────────────────┴──────────────────────────────────────────────────┐
│                        APPLICATION LAYER                             │
├─────────────────────────────────────────────────────────────────────┤
│  Next.js 15 Backend (API Routes)                                    │
│  ├─ /api/auth/* (NextAuth.js)                                       │
│  ├─ /api/bookings/* (Booking Management)                            │
│  ├─ /api/restaurants/* (Restaurant CRUD)                            │
│  ├─ /api/tables/* (Table Availability)                              │
│  ├─ /api/payments/* (Stripe Integration)                            │
│  └─ /api/ws (WebSocket Server)                                      │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
┌──────────────────┴──────────────────────────────────────────────────┐
│                          DATA LAYER                                  │
├─────────────────────────────────────────────────────────────────────┤
│  Prisma ORM                                                          │
│  ├─ Query Builder                                                    │
│  ├─ Type-Safe Database Access                                       │
│  ├─ Migration Management                                            │
│  └─ Connection Pooling                                              │
└──────────────────┬──────────────────────────────────────────────────┘
                   │
┌──────────────────┴──────────────────────────────────────────────────┐
│                       PERSISTENCE LAYER                              │
├─────────────────────────────────────────────────────────────────────┤
│  PostgreSQL (Supabase)                                               │
│  ├─ Tables: User, Restaurant, Booking, Table, Menu, Staff           │
│  ├─ Indexes: Optimized for queries                                  │
│  ├─ Constraints: Foreign keys, unique constraints                   │
│  └─ Row-Level Security (RLS)                                        │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                       EXTERNAL SERVICES                              │
├─────────────────────────────────────────────────────────────────────┤
│  ├─ NextAuth Providers (Google, Facebook, Email)                    │
│  ├─ Stripe (Payment Processing)                                     │
│  ├─ Email Service (Booking Confirmations)                           │
│  └─ SMS Service (Booking Reminders - Optional)                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. Database Schema (Prisma)

```prisma
// prisma/schema.prisma

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// ==================== AUTHENTICATION ====================

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  emailVerified DateTime?
  name          String?
  image         String?
  role          UserRole  @default(CUSTOMER)
  phone         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  accounts      Account[]
  sessions      Session[]
  bookings      Booking[]
  restaurants   Restaurant[] // Restaurants owned by this user
  staffProfiles Staff[]      // Staff assignments

  @@index([email])
  @@map("users")
}

enum UserRole {
  CUSTOMER
  RESTAURANT_OWNER
  STAFF
  ADMIN
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
  @@index([userId])
  @@map("accounts")
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId])
  @@map("sessions")
}

// ==================== RESTAURANT MANAGEMENT ====================

model Restaurant {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  description String?  @db.Text
  address     String
  city        String
  state       String
  zipCode     String
  phone       String
  email       String
  website     String?
  image       String?
  cuisine     String[] // Array of cuisine types
  priceRange  Int      @default(2) // 1-4 scale ($, $$, $$$, $$$$)
  rating      Float    @default(0)
  isActive    Boolean  @default(true)
  ownerId     String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  owner    User       @relation(fields: [ownerId], references: [id], onDelete: Cascade)
  tables   Table[]
  bookings Booking[]
  menu     Menu[]
  staff    Staff[]

  // Operating hours (JSON)
  hours Json // { "monday": { "open": "09:00", "close": "22:00" }, ... }

  @@index([slug])
  @@index([ownerId])
  @@index([city, cuisine])
  @@map("restaurants")
}

// ==================== TABLE MANAGEMENT ====================

model Table {
  id           String   @id @default(cuid())
  restaurantId String
  tableNumber  String
  capacity     Int
  location     String? // "Window", "Patio", "Indoor", etc.
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  // Relations
  restaurant Restaurant @relation(fields: [restaurantId], references: [id], onDelete: Cascade)
  bookings   Booking[]

  @@unique([restaurantId, tableNumber])
  @@index([restaurantId, capacity])
  @@map("tables")
}

// ==================== BOOKING MANAGEMENT ====================

model Booking {
  id            String        @id @default(cuid())
  restaurantId  String
  tableId       String?       // Optional: specific table assignment
  userId        String
  guestName     String
  guestEmail    String
  guestPhone    String
  partySize     Int
  bookingDate   DateTime
  bookingTime   String        // "18:00" format
  status        BookingStatus @default(PENDING)
  specialNote   String?       @db.Text
  paymentStatus PaymentStatus @default(UNPAID)
  paymentId     String?       // Stripe payment ID
  depositAmount Float?        // Optional deposit
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt

  // Relations
  restaurant Restaurant @relation(fields: [restaurantId], references: [id], onDelete: Cascade)
  table      Table?     @relation(fields: [tableId], references: [id])
  user       User       @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([restaurantId, bookingDate])
  @@index([userId])
  @@index([status])
  @@map("bookings")
}

enum BookingStatus {
  PENDING
  CONFIRMED
  SEATED
  COMPLETED
  CANCELLED
  NO_SHOW
}

enum PaymentStatus {
  UNPAID
  PAID
  REFUNDED
}

// ==================== MENU MANAGEMENT ====================

model Menu {
  id           String   @id @default(cuid())
  restaurantId String
  name         String
  description  String?  @db.Text
  category     String   // "Appetizer", "Entree", "Dessert", etc.
  price        Float
  image        String?
  isAvailable  Boolean  @default(true)
  dietaryInfo  String[] // ["Vegetarian", "Gluten-Free", "Vegan"]
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  // Relations
  restaurant Restaurant @relation(fields: [restaurantId], references: [id], onDelete: Cascade)

  @@index([restaurantId, category])
  @@map("menu")
}

// ==================== STAFF MANAGEMENT ====================

model Staff {
  id           String   @id @default(cuid())
  userId       String
  restaurantId String
  role         StaffRole
  hireDate     DateTime @default(now())
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  // Relations
  user       User       @relation(fields: [userId], references: [id], onDelete: Cascade)
  restaurant Restaurant @relation(fields: [restaurantId], references: [id], onDelete: Cascade)

  @@unique([userId, restaurantId])
  @@index([restaurantId])
  @@map("staff")
}

enum StaffRole {
  MANAGER
  HOST
  SERVER
  CHEF
  BARTENDER
}
```

---

## 3. API Endpoint List

### 3.1 Authentication Endpoints
```typescript
// NextAuth.js handles these automatically
GET    /api/auth/signin              // Sign-in page
POST   /api/auth/signin/:provider    // OAuth provider sign-in
GET    /api/auth/callback/:provider  // OAuth callback
POST   /api/auth/signout             // Sign-out
GET    /api/auth/session              // Get current session
```

### 3.2 Restaurant Endpoints
```typescript
GET    /api/restaurants              // List all restaurants (public, with filters)
POST   /api/restaurants              // Create restaurant (owner only)
GET    /api/restaurants/:id          // Get restaurant details (public)
PUT    /api/restaurants/:id          // Update restaurant (owner only)
DELETE /api/restaurants/:id          // Delete restaurant (owner only)
GET    /api/restaurants/:id/availability  // Check table availability by date/time
```

### 3.3 Booking Endpoints
```typescript
GET    /api/bookings                 // List user's bookings (authenticated)
POST   /api/bookings                 // Create new booking (authenticated)
GET    /api/bookings/:id             // Get booking details (authenticated)
PUT    /api/bookings/:id             // Update booking (authenticated, owner/staff)
DELETE /api/bookings/:id             // Cancel booking (authenticated)
GET    /api/bookings/:id/status      // Get real-time booking status
```

### 3.4 Table Endpoints
```typescript
GET    /api/tables                   // List tables for restaurant (staff only)
POST   /api/tables                   // Create table (staff only)
PUT    /api/tables/:id               // Update table (staff only)
DELETE /api/tables/:id               // Delete table (staff only)
GET    /api/tables/:id/schedule      // Get table booking schedule (staff only)
```

### 3.5 Menu Endpoints
```typescript
GET    /api/menu                     // List menu items (public, filter by restaurantId)
POST   /api/menu                     // Create menu item (staff only)
PUT    /api/menu/:id                 // Update menu item (staff only)
DELETE /api/menu/:id                 // Delete menu item (staff only)
```

### 3.6 Payment Endpoints
```typescript
POST   /api/payments/create-intent   // Create Stripe payment intent
POST   /api/payments/confirm         // Confirm payment
POST   /api/payments/refund          // Refund payment (staff only)
GET    /api/payments/:id             // Get payment details
```

### 3.7 Staff Management Endpoints
```typescript
GET    /api/staff                    // List staff for restaurant (manager only)
POST   /api/staff                    // Add staff member (manager only)
PUT    /api/staff/:id                // Update staff role (manager only)
DELETE /api/staff/:id                // Remove staff (manager only)
```

### 3.8 WebSocket Endpoint
```typescript
WS     /api/ws                       // WebSocket connection for real-time updates
// Events:
//   - booking:created
//   - booking:updated
//   - booking:cancelled
//   - table:availability_changed
```

---

## 4. Authentication Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                      AUTHENTICATION FLOW                             │
└─────────────────────────────────────────────────────────────────────┘

1. USER SIGN-IN OPTIONS:
   ├─ Google OAuth
   ├─ Facebook OAuth
   └─ Email/Password (Magic Link)

2. NextAuth.js FLOW:
   ┌─────────────────────────────────────────────────────────┐
   │ Client                                                   │
   │   ↓ Clicks "Sign in with Google"                        │
   │ Next.js Frontend                                         │
   │   ↓ Redirects to /api/auth/signin/google                │
   │ NextAuth.js                                              │
   │   ↓ Redirects to Google OAuth                           │
   │ Google OAuth                                             │
   │   ↓ User authorizes                                      │
   │ NextAuth.js Callback (/api/auth/callback/google)        │
   │   ↓ Creates session in database                         │
   │   ↓ Creates JWT token                                   │
   │   ↓ Sets secure HTTP-only cookie                        │
   │ Client                                                   │
   │   ↓ User is now authenticated                           │
   └─────────────────────────────────────────────────────────┘

3. SESSION MANAGEMENT:
   ├─ JWT stored in HTTP-only cookie (secure)
   ├─ Session persisted in PostgreSQL
   ├─ Session validated on every API request
   └─ Session expires after 30 days (configurable)

4. ROLE-BASED ACCESS CONTROL (RBAC):
   ├─ CUSTOMER: Can create bookings, view own bookings
   ├─ RESTAURANT_OWNER: Manage restaurants, view all bookings
   ├─ STAFF: Manage tables, update bookings, view menu
   └─ ADMIN: Full system access
```

### Authentication Middleware Example

```typescript
// lib/auth/middleware.ts
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function requireAuth(req: Request) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return new Response("Unauthorized", { status: 401 })
  }

  return session
}

export async function requireRole(req: Request, allowedRoles: UserRole[]) {
  const session = await requireAuth(req)

  if (!allowedRoles.includes(session.user.role)) {
    return new Response("Forbidden", { status: 403 })
  }

  return session
}
```

---

## 5. Key Technical Decisions

### 5.1 Database Design Decisions

**Decision 1: Separate Table entity from Booking**
- **Rationale**: Allows flexible table management (add/remove tables without affecting bookings)
- **Trade-off**: Adds complexity but enables dynamic table assignment
- **Implementation**: `tableId` is optional in Booking (can book without specific table assignment)

**Decision 2: Store operating hours as JSON**
- **Rationale**: Flexible structure for different schedules (brunch, dinner-only, etc.)
- **Trade-off**: Less query-able but more flexible

**Decision 3: Use `cuid()` for IDs instead of auto-increment**
- **Rationale**: More secure (no predictable IDs), better for distributed systems
- **Benefit**: Can generate IDs on client-side if needed

### 5.2 Real-Time Architecture Decisions

**Decision 4: WebSocket for availability updates**
- **Use Case**: When customer is browsing, show live table availability
- **Implementation**: Server broadcasts `table:availability_changed` when booking created/cancelled

### 5.3 Payment Integration Decisions

**Decision 5: Optional deposit with Stripe**
- **Rationale**: Reduce no-shows for high-demand restaurants
- **Implementation**: Create `PaymentIntent` when booking confirmed, charge configurable deposit

### 5.4 Performance Optimization

**Decision 6: Database indexing strategy**
- **Critical indexes**: `Restaurant(slug)`, `Booking(restaurantId, bookingDate)`, `User(email)`
- **Composite indexes**: `Restaurant(city, cuisine)`, `Table(restaurantId, capacity)`

**Decision 7: Prisma connection pooling**
- **Configuration**: `connection_limit=10, pool_timeout=20`
- **Rationale**: Serverless-friendly, reduces connection exhaustion

### 5.5 Security Decisions

**Decision 8: Row-Level Security (RLS) with Prisma middleware**
- **Implementation**: Centralized access control in middleware
- **Rationale**: Prevents data leaks, single point of enforcement

**Decision 9: HTTPS-only, secure cookies**
- **Configuration**: HTTP-only, SameSite=lax, Secure=true
- **Rationale**: Prevent XSS, CSRF attacks

---

## Cost Analysis (Oracle's Invoice)

### Session Cost Summary
| Category | Cost | Details |
|----------|------|---------|
| Architect Coordination | $1.20 | ~40K input, ~8K output tokens |
| External Services | $0.00 | (No external API calls) |
| **Total Session Cost** | **$1.20** | |

### ROI Analysis
| Metric | AI Agent (Architect) | Manual Architecture | Savings |
|--------|---------------------|---------------------|---------|
| Time | 5 minutes | 2-4 hours | 95.8% |
| Cost | $1.20 | $200-400 (architect hourly) | 99.4% |

---

**Document Version**: 1.0
**Last Updated**: 2025-12-04
