# Restaurant Management App - UI/UX Specification

**Version**: 1.0
**Last Updated**: 2025-12-04
**Author**: Artemis Codesmith 🎨 (Justice League)

---

## Design System Foundation

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| **Primary** | `#FF6B35` (Coral Orange) | Actions, CTAs, active states |
| **Secondary** | `#4ECDC4` (Teal) | Success states, confirmations |
| **Neutral Dark** | `#2C3E50` (Charcoal) | Text, headers |
| **Neutral Light** | `#ECF0F1` (Light Gray) | Backgrounds |
| **Neutral Medium** | `#95A5A6` (Medium Gray) | Borders, disabled states |
| **Error** | `#E74C3C` (Red) | Errors, cancellations |
| **Warning** | `#F39C12` (Amber) | Warnings, pending states |

### Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Headings | Inter | 600-700 | 20-32px |
| Body | Inter | 400-500 | 14-16px |
| Caption | Inter | 400 | 12px |

### Spacing Scale

`4px / 8px / 12px / 16px / 24px / 32px / 48px / 64px`

---

## 1. Customer Booking Flow

### 1.1 Restaurant Search Screen

**Purpose**: Enable customers to discover restaurants by location, cuisine, or availability.

**Key Components**:
- Search bar (location autocomplete + date/time/party size inputs)
- Filter chips (cuisine type, price range, features)
- Restaurant card grid (photo, name, rating, price level, distance)
- Map view toggle
- Sort dropdown (relevance, distance, rating, price)

**User Interactions**:
- Type location → autocomplete suggestions appear
- Select date/time/party size → results filter in real-time
- Click filter chip → multi-select filtering
- Tap restaurant card → navigate to restaurant detail
- Toggle map view → see restaurant locations on interactive map

**Responsive Considerations**:
- **Mobile (375px)**: Single column cards, sticky search bar, bottom sheet filters
- **Tablet (768px)**: Two-column grid, side panel filters
- **Desktop (1440px)**: Three-column grid with persistent left sidebar filters

---

### 1.2 Restaurant Detail Screen

**Purpose**: Display comprehensive restaurant information to help customers make booking decisions.

**Key Components**:
- Hero image carousel (4-6 photos)
- Restaurant info card (name, cuisine, price, rating, address, hours)
- Availability calendar (7-day week view with time slots)
- Menu preview (3-4 signature dishes with thumbnails)
- Reviews section (star rating breakdown + recent reviews)
- Amenities/features icons (parking, outdoor seating, wheelchair accessible)
- "Book Now" sticky CTA button

**User Interactions**:
- Swipe hero images → view photo gallery
- Tap calendar date → show available time slots for that day
- Select time slot → highlight selected slot, enable "Continue" button
- Tap "View Full Menu" → expand menu modal
- Scroll reviews → lazy load more reviews
- Click "Book Now" → proceed to confirmation

**Responsive Considerations**:
- **Mobile**: Vertical scroll layout, collapsible sections, bottom sticky CTA
- **Tablet**: Two-column (info + availability side-by-side)
- **Desktop**: Three-column (info | availability | menu preview)

---

### 1.3 Booking Confirmation Screen

**Purpose**: Capture final booking details and confirm reservation.

**Key Components**:
- Booking summary card (restaurant, date, time, party size)
- Customer information form (name, email, phone)
- Special requests textarea
- Payment method selector (if deposit required)
- Terms and conditions checkbox
- "Confirm Reservation" button
- Cancellation policy notice

**User Interactions**:
- Fill form fields → real-time validation (email format, phone format)
- Type special requests → character counter (0/500)
- Toggle payment method → show/hide card input fields
- Check T&C checkbox → enable "Confirm" button
- Click "Confirm" → loading state → success confirmation

**Responsive Considerations**:
- **Mobile**: Full-width form, single column, bottom sticky "Confirm" button
- **Tablet**: Centered form (max-width 600px), sidebar booking summary
- **Desktop**: Two-column (form | sticky summary sidebar)

---

## 2. Restaurant Dashboard

**Purpose**: Provide restaurant managers with real-time overview of bookings, revenue, and operations.

**Key Components**:
- Metrics cards (today's bookings, week revenue, table occupancy %, avg. party size)
- Bookings timeline (hourly view with reservation blocks)
- Table status grid (available/occupied/reserved visual representation)
- Quick actions panel (accept/decline pending bookings)
- Recent activity feed (new bookings, cancellations, customer messages)
- Date range selector
- Notification badge (pending actions count)

**User Interactions**:
- Click metric card → drill down into detailed report
- Hover timeline block → show booking details tooltip
- Click table in grid → open table detail modal
- Click "Accept/Decline" → update booking status, show toast notification
- Select date range → refresh dashboard data
- Click activity item → navigate to relevant detail screen

**Responsive Considerations**:
- **Mobile**: Vertical stack (metrics → timeline → tables), collapsible sections
- **Tablet**: 2×2 metrics grid, horizontal scrollable timeline, 4-column table grid
- **Desktop**: 4-column metrics, multi-day timeline, 6-column table grid, sticky sidebar

---

## 3. Table Management View

**Purpose**: Enable real-time table assignment and seating optimization.

**Key Components**:
- Floor plan canvas (drag-and-drop table layout)
- Table info sidebar (table number, capacity, status, current reservation)
- Status filter tabs (All / Available / Occupied / Reserved / Maintenance)
- Search bar (find table by number or reservation name)
- "Add Table" button
- Time scrubber (adjust view to different time of day)

**User Interactions**:
- Drag table on floor plan → reposition table, snap to grid
- Click table → select table, show details in sidebar
- Double-click table → open edit modal (change capacity, mark maintenance)
- Click status filter → filter tables by status
- Search reservation → highlight assigned table on floor plan
- Drag time scrubber → visualize table status at different times

**Responsive Considerations**:
- **Mobile**: List view replaces floor plan (table cards with status badges)
- **Tablet**: Split view (floor plan left, sidebar right), pinch-to-zoom
- **Desktop**: Full canvas floor plan with floating sidebar

---

## 4. Menu Editor

**Purpose**: Allow restaurant staff to create, update, and organize menu items.

**Key Components**:
- Category tabs (Appetizers / Mains / Desserts / Drinks)
- Menu items table (name, description, price, dietary tags, availability toggle)
- "Add Item" button
- Bulk actions toolbar (delete, duplicate, change category)
- Image upload dropzone
- Rich text editor (for descriptions)
- Drag handles (reorder items)

**User Interactions**:
- Click category tab → switch to that menu section
- Click "Add Item" → open create modal with form
- Toggle availability switch → mark item as unavailable (grayed out)
- Drag item row → reorder items within category
- Click "Edit" icon → open edit modal (pre-filled form)
- Upload image → show thumbnail preview, cropping tool
- Type in rich editor → apply formatting (bold, italic, bullet points)

**Responsive Considerations**:
- **Mobile**: Card-based layout (one item per card), bottom action sheet
- **Tablet**: Two-column card grid, inline editing
- **Desktop**: Data table with inline editing cells, sidebar for detailed editing

---

## Component Library (10 Core Components)

### 1. Button
- **Variants**: Primary, Secondary, Outline, Ghost, Danger
- **Sizes**: Small (32px), Medium (40px), Large (48px)
- **States**: Default, Hover, Active, Disabled, Loading (spinner)

### 2. Input Field
- **Types**: Text, Email, Tel, Number, Date, Time
- **Features**: Label, placeholder, helper text, error message, prefix/suffix icons
- **States**: Default, Focus, Error, Disabled

### 3. Card
- **Sections**: Header, Body, Footer
- **Variants**: Elevated (shadow), Outlined (border), Flat
- **Padding**: 16px / 24px

### 4. Modal/Dialog
- **Sizes**: Small (400px), Medium (600px), Large (800px), Full-screen
- **Components**: Close button (top-right), header, scrollable body, sticky footer
- **Backdrop**: Semi-transparent overlay with blur

### 5. Dropdown/Select
- **Features**: Search/filter, multi-select, grouped options
- **States**: Open, Closed, Loading, Error
- **Max height**: 300px with scroll

### 6. Toast Notification
- **Variants**: Success (teal), Error (red), Warning (amber), Info (blue)
- **Duration**: 3s auto-dismiss (configurable)
- **Position**: Top-right, bottom-right, top-center

### 7. Data Table
- **Features**: Sortable columns, pagination, row selection, inline editing
- **Mobile fallback**: Card-based list view
- **Sticky header**: On scroll

### 8. Tabs
- **Variants**: Underline, Pills, Boxed
- **Mobile**: Scrollable with horizontal scroll indicators
- **Active state**: Primary color highlight

### 9. Badge/Chip
- **Variants**: Filled, Outlined, Soft (low opacity background)
- **Sizes**: Small (20px height), Medium (24px height)
- **Removable**: With close icon (X)

### 10. Calendar Picker
- **Views**: Month, Week, Day
- **Features**: Date range selection, disabled dates, min/max constraints
- **Mobile**: Full-screen overlay
- **Desktop**: Inline dropdown

---

## Responsive Breakpoints

| Breakpoint | Range | Layout |
|------------|-------|--------|
| Mobile | 320px - 767px | Single column, touch-optimized |
| Tablet | 768px - 1023px | Two-column, hybrid touch/mouse |
| Desktop | 1024px+ | Multi-column, hover states, keyboard shortcuts |

---

## Accessibility Requirements

- **Standard**: WCAG 2.1 Level AA compliance
- **Color Contrast**: 4.5:1 minimum for text, 3:1 for UI components
- **Keyboard Navigation**: All interactive elements accessible via Tab
- **Screen Reader**: ARIA labels on icons, live regions for dynamic updates
- **Focus Indicators**: 2px solid outline on focused elements

---

## Animation Guidelines

| Type | Duration | Easing |
|------|----------|--------|
| Micro-interactions | 150ms | ease-out |
| Page transitions | 300ms | ease-in-out |
| Modal open/close | 200ms | ease-out |
| Loading skeletons | Infinite pulse | linear |

---

**Document Version**: 1.0
**Last Updated**: 2025-12-04
