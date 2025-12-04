# Restaurant Booking App - Quick Reference Guide
**For Development Team**

**Version:** 1.0
**Last Updated:** December 4, 2025

---

## 🎯 Product at a Glance

**One-Liner:** AI-powered restaurant booking platform with kitchen integration that saves restaurants 60% on costs while increasing table utilization by 20%.

**Target Users:**
1. Restaurant Owners/Managers (decision makers)
2. Front-of-House Staff (hosts, servers)
3. Kitchen Staff (chefs, line cooks)
4. Diners/Customers (booking guests)

**Core Value Proposition:**
- 60% lower cost than OpenTable ($199/mo vs $449/mo + per-cover fees)
- Kitchen integration (unique differentiator)
- Same-day onboarding (vs 2-4 weeks for competitors)
- AI-powered table optimization (+20% utilization)
- No-show reduction from 15% to <5%

---

## 🚀 MVP Features (3-Month Timeline)

### Must-Have for Launch:

**Booking Engine:**
- ✅ Create/modify/cancel reservations (online + phone)
- ✅ Real-time availability calculation
- ✅ Guest profiles with preferences
- ✅ Email/SMS confirmations and reminders

**Operations:**
- ✅ Visual floor plan with drag-and-drop table assignment
- ✅ Walk-in and waitlist management with SMS notifications
- ✅ Guest check-in workflow
- ✅ Staff user management (role-based access)

**Admin:**
- ✅ Restaurant profile setup (hours, tables, policies)
- ✅ Booking policy configuration (deposits, cancellation)
- ✅ Basic dashboard with daily/weekly/monthly stats

**Payments:**
- ✅ Stripe integration for deposits and no-show fees
- ✅ Credit card tokenization (PCI DSS compliant)

**Notifications:**
- ✅ Twilio (SMS) and SendGrid (Email) integration
- ✅ Automated confirmation, reminder, and feedback flows

---

## 🏗️ Technical Architecture (High-Level)

### Tech Stack Recommendations:

**Frontend:**
- Framework: Next.js 14+ (App Router)
- UI Library: React 19+
- Styling: Tailwind CSS 4
- Components: Radix UI (accessibility built-in)
- State: React Context + hooks (or Zustand for complex state)
- Real-time: WebSocket (Socket.io or native WebSockets)

**Backend:**
- API: Node.js with Express or Next.js API routes
- Database: PostgreSQL 15+ (ACID compliance)
- ORM: Prisma (type-safe, migration support)
- Authentication: NextAuth.js or Auth0
- Caching: Redis (for real-time table status)

**Infrastructure:**
- Hosting: Vercel (frontend) + AWS (backend/database)
- CDN: CloudFlare or Vercel Edge
- Database: AWS RDS (PostgreSQL) or Supabase
- Storage: AWS S3 (for restaurant images/floor plans)
- Monitoring: New Relic or Datadog
- Error Tracking: Sentry

**Third-Party Services:**
- Payments: Stripe
- SMS: Twilio
- Email: SendGrid
- Maps: Google Maps API

---

## 📊 Database Schema (Core Tables)

### Essential Tables for MVP:

```
restaurants
├── id (uuid, primary key)
├── name (text)
├── email (text, unique)
├── phone (text)
├── address (jsonb)
├── hours (jsonb)
├── timezone (text)
├── policies (jsonb: booking_window, cancellation_deadline, deposit_required)
├── stripe_account_id (text)
├── created_at (timestamp)
└── updated_at (timestamp)

tables
├── id (uuid, primary key)
├── restaurant_id (uuid, foreign key)
├── name (text: "Table 5", "Booth 2")
├── capacity (integer)
├── position (jsonb: x, y coordinates for floor plan)
├── section (text: "Main Dining", "Patio")
├── features (text[]: "Window", "Booth", "Quiet")
└── status (enum: available, occupied, reserved, dirty)

bookings
├── id (uuid, primary key)
├── booking_reference (text, unique, 8 chars)
├── restaurant_id (uuid, foreign key)
├── table_id (uuid, foreign key, nullable)
├── guest_id (uuid, foreign key, nullable)
├── guest_name (text)
├── guest_email (text)
├── guest_phone (text)
├── party_size (integer)
├── booking_date (date)
├── booking_time (time)
├── special_requests (text)
├── dietary_restrictions (text[])
├── status (enum: pending, confirmed, checked_in, completed, cancelled, no_show)
├── checked_in_at (timestamp)
├── created_by (uuid: staff user or 'online')
├── payment_intent_id (text: Stripe)
├── created_at (timestamp)
└── updated_at (timestamp)

guests (optional profiles)
├── id (uuid, primary key)
├── email (text, unique)
├── phone (text)
├── name (text)
├── dietary_restrictions (text[])
├── seating_preferences (text[])
├── special_occasions (jsonb[])
├── vip (boolean)
├── notes (text)
├── created_at (timestamp)
└── updated_at (timestamp)

users (staff)
├── id (uuid, primary key)
├── restaurant_id (uuid, foreign key)
├── email (text, unique)
├── name (text)
├── role (enum: owner, manager, host, server, kitchen, read_only)
├── password_hash (text)
├── mfa_enabled (boolean)
├── last_login (timestamp)
├── created_at (timestamp)
└── updated_at (timestamp)

waitlist
├── id (uuid, primary key)
├── restaurant_id (uuid, foreign key)
├── guest_name (text)
├── guest_phone (text)
├── party_size (integer)
├── estimated_wait_minutes (integer)
├── status (enum: waiting, notified, confirmed, seated, cancelled)
├── notified_at (timestamp)
├── expires_at (timestamp)
├── created_at (timestamp)
└── updated_at (timestamp)
```

---

## 🔐 Security Requirements

### Authentication:
- ✅ Password: 12+ characters, mixed case, numbers, symbols
- ✅ Session timeout: 30 minutes inactivity
- ✅ MFA: Optional for owners/managers
- ✅ OAuth: Google, Apple, Facebook for diners
- ✅ JWT tokens: 24-hour expiration

### Data Protection:
- ✅ TLS 1.3 encryption in transit
- ✅ AES-256 encryption at rest (PII)
- ✅ Credit cards tokenized via Stripe (NEVER stored)
- ✅ Database encryption with key rotation (90 days)
- ✅ GDPR compliance (data export, deletion)

### API Security:
- ✅ Rate limiting: 1000 requests/hour per user
- ✅ CORS: Whitelist restaurant domains only
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS prevention (input sanitization)
- ✅ CSRF protection (tokens)

---

## 🎨 Design System (Key Components)

### Component Library:
1. **Buttons:** Primary, Secondary, Danger, Ghost
2. **Forms:** Text input, Select, Date/Time picker, Checkbox, Radio
3. **Tables:** Data table with sorting/filtering
4. **Modals:** Confirmation, Form, Full-screen
5. **Notifications:** Toast, Alert, Banner
6. **Navigation:** Sidebar, Top bar, Breadcrumbs
7. **Cards:** Stat card, Booking card, Table card
8. **Floor Plan:** Draggable table elements, Grid layout

### Accessibility:
- ✅ WCAG 2.1 Level AA compliance
- ✅ Keyboard navigation (all features)
- ✅ Screen reader support (ARIA labels)
- ✅ Color contrast: 4.5:1 minimum
- ✅ Focus indicators visible
- ✅ Skip to main content links

### Mobile Responsiveness:
- ✅ Desktop: 1920×1080+
- ✅ Laptop: 1366×768+
- ✅ Tablet: iPad (768×1024), iPad Pro (1024×1366)
- ✅ Mobile: iPhone 12+ (390×844), Android (360×640 min)

---

## 🧪 Testing Strategy

### Unit Tests (80%+ coverage):
- Business logic (availability calculation, pricing)
- Data validation (input sanitization)
- Utility functions (date/time formatting)

### Integration Tests:
- API endpoints (create/read/update/delete bookings)
- Database operations (CRUD + transactions)
- Third-party integrations (Stripe, Twilio, SendGrid)

### End-to-End Tests (Playwright/Cypress):
- Customer booking flow (search → book → confirm)
- Staff booking flow (phone → create → assign table)
- Check-in workflow
- Waitlist management
- Payment processing

### Performance Tests (K6/Artillery):
- Load: 1000 concurrent users
- Stress: 2x expected peak traffic
- Endurance: 24-hour sustained load
- Spike: 10x sudden traffic increase

### Accessibility Tests:
- Automated: axe-core in CI/CD
- Manual: JAWS, NVDA, VoiceOver testing

---

## 📈 Performance Requirements

### Response Times:
- Page Load (FCP): <1.5s (target), <2.5s (acceptable)
- Booking Creation: <500ms (target), <1s (acceptable)
- Availability Search: <300ms (target), <500ms (acceptable)
- Table Status Update: <2s (real-time via WebSocket)

### Scalability:
- 1,000 concurrent users per instance
- 100 bookings per minute during peak
- Horizontal auto-scaling (2x capacity at peak)

### Availability:
- 99.9% uptime SLA (8.76 hours downtime/year)
- <60 seconds automatic failover
- 4 hours max planned maintenance/month

---

## 🚦 Key User Flows

### 1. Customer Online Booking (Primary Flow):
```
1. Guest searches by date, time, party size
   └─ System shows available time slots (±30 min)
2. Guest selects time slot
   └─ System displays restaurant details, policies
3. Guest enters contact info + special requests
   └─ System validates input
4. If party >6: Payment form (Stripe)
   └─ Credit card tokenized, hold placed
5. Booking created
   └─ Email + SMS confirmation sent within 30s
6. 24 hours before: Reminder sent
   └─ Guest confirms via one-click link
7. Check-in: Guest arrives
   └─ Staff marks as "Seated"
8. 90 minutes after: Feedback SMS sent
```

### 2. Staff Phone Booking (Secondary Flow):
```
1. Host answers phone
2. Host searches for existing guest OR creates new profile
   └─ Type-ahead search by name/phone (autocomplete)
3. Host selects date, time, party size
   └─ System shows available tables
4. Host selects table OR auto-assigns
5. Host adds special requests/notes
6. Booking confirmed
   └─ Guest receives SMS confirmation
```

### 3. Walk-In + Waitlist (Tertiary Flow):
```
1. Guest arrives without booking
2. Host checks for available tables
   └─ If available: Create booking + seat immediately
   └─ If full: Add to waitlist
3. Waitlist entry created (name, phone, party size)
   └─ Estimated wait time calculated
4. When table ready: SMS sent ("Reply YES within 10 min")
5. Guest confirms via SMS
   └─ Host assigns table, guest seated
6. If no response: Next party notified
```

---

## 🎯 Success Metrics (KPIs to Track)

### Business Metrics:
- **MRR (Monthly Recurring Revenue):** $75K (6 mo), $500K (12 mo)
- **Active Restaurants:** 500 (6 mo), 2000 (12 mo)
- **ARRR (Avg Revenue per Restaurant):** $150 (6 mo), $250 (12 mo)
- **Restaurant Churn Rate:** <5% (6 mo), <3% (12 mo)

### Operational Metrics:
- **Table Utilization Rate:** 78% (6 mo), 85% (12 mo)
- **No-Show Rate:** <7% (6 mo), <5% (12 mo)
- **Staff Time Saved:** 8 hrs/week (6 mo), 12 hrs/week (12 mo)

### Customer Metrics:
- **Booking Completion Rate:** 85% (6 mo), 92% (12 mo)
- **Average Booking Time:** <60 seconds
- **NPS (Restaurants):** 50+ (6 mo), 60+ (12 mo)
- **NPS (Diners):** 60+ (6 mo), 70+ (12 mo)

### Technical Metrics:
- **Uptime:** 99.9%
- **API Response Time (p95):** <500ms
- **Page Load Time (p95):** <2.5s
- **Error Rate:** <0.1%

---

## 🐛 Common Edge Cases

### Booking Creation:
- ❌ Duplicate booking (same customer, time, restaurant) → Block
- ❌ Booking during closed hours → Show error
- ❌ Party size exceeds max → Suggest "Call restaurant"
- ❌ Last-minute booking (<2 hours) → Require manual approval
- ❌ Restaurant at capacity → Offer waitlist

### Payment Processing:
- ❌ Card declined → Hold booking 15 min, send SMS to update payment
- ❌ Card expires before reservation → Notify guest to update
- ❌ Dispute/chargeback → Provide booking details to Stripe

### Real-Time Updates:
- ❌ Internet connection lost → Show offline indicator, queue changes
- ❌ Conflicting table assignments → Show warning, last change wins
- ❌ Simultaneous modifications → Conflict resolution (timestamp-based)

### Waitlist:
- ❌ Guest confirms then leaves → Manual removal by staff
- ❌ Phone number invalid → Prompt staff to verify before adding
- ❌ Waitlist full (>20 parties) → Take contact info for callback

---

## 🔄 API Endpoints (RESTful)

### Bookings:
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking details
- `PATCH /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking
- `GET /api/bookings` - List bookings (with filters)
- `POST /api/bookings/:id/check-in` - Check in guest
- `POST /api/bookings/:id/no-show` - Mark as no-show

### Availability:
- `GET /api/restaurants/:id/availability` - Get available time slots
  - Query params: date, time, party_size

### Tables:
- `GET /api/restaurants/:id/tables` - Get floor plan
- `PATCH /api/tables/:id/status` - Update table status
- `POST /api/tables/:id/assign` - Assign booking to table

### Waitlist:
- `POST /api/waitlist` - Add to waitlist
- `GET /api/waitlist` - Get current waitlist
- `PATCH /api/waitlist/:id/notify` - Send notification
- `DELETE /api/waitlist/:id` - Remove from waitlist

### Payments:
- `POST /api/payments/create-intent` - Create Stripe PaymentIntent
- `POST /api/payments/confirm` - Confirm payment
- `POST /api/payments/refund` - Issue refund

### WebSocket Events:
- `table:status_changed` - Real-time table status update
- `booking:created` - New booking notification
- `booking:checked_in` - Guest checked in
- `waitlist:updated` - Waitlist position changed

---

## 📦 Third-Party Integration Guide

### Stripe (Payments):
```javascript
// Create PaymentIntent for deposit
const paymentIntent = await stripe.paymentIntents.create({
  amount: 5000, // $50.00 in cents
  currency: 'usd',
  customer: customerId,
  capture_method: 'manual', // Hold, don't charge yet
  metadata: { booking_id: '12345' }
});

// Capture on check-in OR release hold
await stripe.paymentIntents.capture(paymentIntent.id); // Charge
await stripe.paymentIntents.cancel(paymentIntent.id); // Release
```

### Twilio (SMS):
```javascript
// Send confirmation SMS
await twilio.messages.create({
  to: '+15551234567',
  from: process.env.TWILIO_PHONE,
  body: `Your table at Mario's is confirmed for Dec 5 at 7:00pm. Party of 4. Booking #AB12CD34. Reply CANCEL to cancel.`
});
```

### SendGrid (Email):
```javascript
// Send confirmation email
await sgMail.send({
  to: 'guest@example.com',
  from: 'reservations@restaurant.com',
  subject: 'Your Reservation Confirmation',
  templateId: 'd-xxxxx', // SendGrid dynamic template
  dynamicTemplateData: {
    booking_reference: 'AB12CD34',
    restaurant_name: "Mario's Italian Bistro",
    date: 'December 5, 2025',
    time: '7:00 PM',
    party_size: 4
  }
});
```

---

## 🚀 Deployment Checklist

### Pre-Launch:
- [ ] All unit tests passing (80%+ coverage)
- [ ] All integration tests passing
- [ ] E2E tests passing (critical flows)
- [ ] Performance tests meet targets
- [ ] Accessibility audit passed (WCAG 2.1 AA)
- [ ] Security review completed
- [ ] PCI DSS compliance verified (Stripe)
- [ ] GDPR/CCPA compliance verified
- [ ] Database migrations tested
- [ ] Monitoring and alerting configured
- [ ] Error tracking setup (Sentry)
- [ ] SSL certificates configured
- [ ] Domain DNS configured
- [ ] CDN configured (CloudFlare)
- [ ] Backup and disaster recovery tested

### Post-Launch:
- [ ] Health check endpoint monitored
- [ ] Error rate below threshold (<0.1%)
- [ ] Response times within SLA (<500ms API)
- [ ] Beta partners onboarded (10-15 restaurants)
- [ ] Customer support trained
- [ ] Feedback loop established (NPS surveys)

---

## 📞 Support & Resources

### Documentation:
- Full PRD: `/PRD.md`
- Validation Summary: `/docs/PRD-VALIDATION-SUMMARY.md`
- Quick Reference: `/docs/QUICK-REFERENCE-GUIDE.md` (this file)

### Development Resources:
- API Documentation: (Generate with Swagger/OpenAPI)
- Component Storybook: (Create with Storybook.js)
- Database Schema: (Generate with Prisma Studio)

### External Resources:
- Stripe Docs: https://stripe.com/docs
- Twilio Docs: https://www.twilio.com/docs
- SendGrid Docs: https://docs.sendgrid.com
- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/

---

**Version History:**
| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Dec 4, 2025 | Initial quick reference guide created |

**Maintained By:** Product Manager (Justice League)
**Questions?** Refer to full PRD or contact Product Manager
