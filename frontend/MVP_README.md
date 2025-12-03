# Ordel MVP - Frontend

Complete MVP frontend implementation with all functionalities using mock data. Built with Next.js, matching the existing design system.

## 🎯 What's Included

### Pages & Features

#### 1. **Dashboard** (`/mvp/dashboard`)
- Real-time stats and insights
- Recent orders overview
- Order sources breakdown
- Top cities analytics
- Quick stats cards (pending, confirmed, delivered)

#### 2. **Orders Management** (`/mvp/orders`)
- Complete orders list with filtering
- Search by customer, phone, or order ID
- Status filters (pending, confirmed, delivered)
- Inline status updates
- Export functionality (CSV/Excel simulation)
- Responsive table/card views
- Real-time status tracking

#### 3. **Order Detail** (`/mvp/orders/[id]`)
- Full customer information display
- Order items breakdown
- Original WhatsApp message preview
- AI confidence scores
- Status timeline
- Quick action buttons (call, message, download)
- Delivery tracking

#### 4. **Customers** (`/mvp/customers`)
- Customer cards with aggregated stats
- Search and filtering
- Total orders and spend tracking
- Repeat customer analytics
- Export customer data

#### 5. **Settings** (`/mvp/settings`)
- **WhatsApp Integration**
  - Provider status (360dialog, Twilio, Meta)
  - Webhook URL with copy functionality
  - API key management
- **Team Management**
  - Team member list
  - Role assignment
  - Invite new members
- **Business Settings**
  - Business information
  - Timezone configuration
- **Notifications**
  - Customizable notification preferences

#### 6. **Authentication**
- **Login** (`/mvp/login`)
  - Email login
  - OAuth providers (Google, GitHub)
  - Clean, centered layout
- **Signup** (`/mvp/signup`)
  - Business registration
  - Email verification
  - Trust badges

#### 7. **Onboarding** (`/mvp/onboarding`)
- 3-step wizard:
  1. Connect WhatsApp provider
  2. Send test message
  3. Invite team members
- Progress tracking
- Skip option
- Interactive guidance

### Design Features

✅ **Same UI/UX as Demo**
- Identical color palette and gradients (pure white background in light mode)
- Consistent typography and spacing
- Same animation patterns (framer-motion)
- Lucide icons throughout
- Dark/Light mode support
- Full responsive design

✅ **Enhanced Interactive Elements**
- **Micro-animations**: Scale, lift, and rotation effects on hover
- **Smart hover states**: Cards, buttons, and table rows with smooth transitions
- **Icon animations**: Pulse, bounce, and rotate effects on interactions
- **Border highlights**: Visual feedback on table rows and action items
- **Shadow effects**: Elevation changes for depth and interactivity
- **Focus rings**: Clear input focus indicators
- **Loading states**: Skeleton loaders and disabled states during updates
- **Toast notifications**: Success/error/info/warning feedback system
- **Copy-to-clipboard**: Instant feedback with animations
- **Real-time status updates**: Smooth transitions with user feedback
- **Keyboard shortcuts**: ⌘D (Dashboard), ⌘O (Orders), ⌘U (Customers), ⌘, (Settings), ? (Help)
- **Empty states**: Beautiful placeholders with icons and helpful messages

✅ **Components**
- Reuses existing UI primitives (`components/ui/*`)
- Consistent with marketing site design
- Mobile-first responsive
- Accessibility compliant

## 🚀 Getting Started

### View the MVP

1. Start the development server:
```bash
pnpm dev
```

2. Open your browser and navigate to:
```
http://localhost:3000/mvp/dashboard
```

### Navigation

- **Marketing Site**: `/` (existing demo)
- **MVP Dashboard**: `/mvp/dashboard`
- **Orders**: `/mvp/orders`
- **Order Detail**: `/mvp/orders/ORD-1024` (or any order ID)
- **Customers**: `/mvp/customers`
- **Settings**: `/mvp/settings`
- **Login**: `/mvp/login`
- **Signup**: `/mvp/signup`
- **Onboarding**: `/mvp/onboarding`

### Quick Links

From any page, use the sidebar navigation to jump between sections. The mobile menu works on smaller screens.

## 📊 Mock Data

All data is stored in `components/mvp/mock-data.ts`:
- 3 sample orders (different statuses)
- Customer information
- Insight statistics
- Onboarding steps
- Provider configurations

### Editing Mock Data

To add more orders or modify data:

```typescript
// components/mvp/mock-data.ts
export const mockOrders: Order[] = [
  {
    id: "ORD-1024",
    customer: "Sara L.",
    phone: "0612-334455",
    city: "Casablanca",
    address: "45 Rue Ibn Sina",
    total: 1390,
    status: "pending",
    // ... more fields
  },
  // Add more orders here
]
```

## 🧩 New Components

### Toast System (`components/mvp/toast.tsx`)
- Context-based notification system
- 4 types: success, error, info, warning
- Auto-dismiss with customizable duration
- Smooth entry/exit animations
- Positioned bottom-right with stacking
- Close button on each toast

### Skeleton Loaders (`components/mvp/skeleton.tsx`)
- `Skeleton`: Base skeleton component
- `OrdersTableSkeleton`: Loading state for orders table
- `CustomerCardSkeleton`: Loading state for customer grid
- `StatCardSkeleton`: Loading state for dashboard stats
- Pulse animations with smooth fade-in

### Keyboard Shortcuts (`components/mvp/keyboard-shortcuts.tsx`)
- Global keyboard navigation hook
- Navigation shortcuts (⌘D, ⌘O, ⌘U, ⌘,)
- Help overlay with ? key
- Smart detection (won't trigger when typing)
- Cross-platform (Cmd on Mac, Ctrl on Windows/Linux)

## 🎨 Design System

### Colors
Matches existing demo exactly:
- Primary: `#38e890` (green) - `oklch(0.85 0.15 160)`
- Background (Light): `oklch(1 0 0)` - Pure white
- Background (Dark): `oklch(0.165 0.005 160)` - Dark green-tinted
- Muted: `oklch(0.96 0.005 160)` (light) / `oklch(0.27 0.015 160)` (dark)
- Border: Subtle with `border-border`
- Text: `foreground` and `muted-foreground`
- All colors use CSS variables from `globals.css`

### Typography
- Headers: Bold, large sizing
- Body: Clean, readable
- Mono: For codes, phones, order IDs

### Layout
- Sidebar: Fixed left on desktop, drawer on mobile
- Top bar: Language switcher + theme toggle
- Content: Max-width containers with padding
- Cards: Elevated with hover effects

## 🔧 Technical Details

### Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Shadcn/ui primitives

### File Structure
```
app/mvp/
├── layout.tsx              # Dashboard layout wrapper
├── page.tsx               # Redirects to dashboard
├── dashboard/
│   └── page.tsx           # Main dashboard
├── orders/
│   ├── page.tsx           # Orders list
│   └── [id]/
│       └── page.tsx       # Order detail
├── customers/
│   └── page.tsx           # Customers grid
├── settings/
│   └── page.tsx           # Settings page
├── login/
│   └── page.tsx           # Login
├── signup/
│   └── page.tsx           # Signup
└── onboarding/
    └── page.tsx           # Onboarding wizard

components/mvp/
├── mock-data.ts                  # All mock data
├── sidebar.tsx                   # Navigation sidebar
├── dashboard-layout.tsx          # Layout wrapper
├── toast.tsx                     # Toast notification system
├── skeleton.tsx                  # Loading skeleton components
└── keyboard-shortcuts.tsx        # Global keyboard shortcuts hook
```

### State Management
- Local React state (useState)
- No external state library needed for MVP
- Ready for API integration

## 🔄 API Integration (Next Steps)

The MVP is designed for easy backend integration:

### Orders API
```typescript
// Replace mock data with:
const { data } = await fetch('/api/orders')
```

### Status Updates
```typescript
// POST to API instead of local state:
await fetch(`/api/orders/${id}/status`, {
  method: 'POST',
  body: JSON.stringify({ status: 'confirmed' })
})
```

### Authentication
```typescript
// Use NextAuth or similar:
import { signIn, signOut } from 'next-auth/react'
```

## 📱 Responsive Breakpoints

- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

All pages are fully responsive with:
- Mobile navigation drawer
- Responsive grids
- Touch-friendly controls
- Optimized spacing

## ✨ UX Enhancements

### Interaction Design
Every interaction provides immediate feedback:

**Hover Effects**
- Cards lift with `-translate-y-1` on hover
- Buttons scale with `hover:scale-105`
- Table rows highlight with border accent
- Icons animate (pulse, bounce, rotate)
- Smooth transitions on all interactive elements

**Click Feedback**
- Scale down with `whileTap={{ scale: 0.95 }}`
- Loading states with disabled styling
- Toast notifications for actions
- Visual confirmation on status changes

**Keyboard Navigation**
- Full keyboard support with shortcuts
- Tab navigation with focus indicators
- Escape to close modals/drawers
- Quick navigation between pages

**Loading States**
- Skeleton loaders during data fetch
- Disabled states with opacity changes
- Smooth transition when content loads
- Progress indicators for multi-step flows

**Empty States**
- Meaningful icons and messages
- Helpful guidance for next actions
- Fade-in animations
- Clear call-to-actions

### Status Management
Orders can be updated inline:
- Click status dropdown on any order
- Changes are instant with toast feedback (mock state)
- Smooth color transitions
- Timeline updates automatically
- Visual feedback with color coding
- Timeline updates automatically

### Export Functionality
Click "Export" buttons to:
- Generate CSV/Excel (simulated)
- Download order data
- Works from orders list or detail page

### Search & Filters
- Real-time search across orders/customers
- Filter by status, city, date
- Instant results (no API delay)

### Onboarding Flow
First-time users see:
- Step-by-step wizard
- Progress indication
- Interactive guidance
- Skip option available

## 🎯 Demo Flow

1. **Start**: Visit `/mvp/login`
2. **Login**: Click "Continue with Email" (no validation)
3. **Dashboard**: View stats and recent orders
4. **Orders**: Browse and filter orders
5. **Detail**: Click any order to see full details
6. **Status**: Update order status inline
7. **Customers**: View customer aggregations
8. **Settings**: Configure integrations

## 🚧 No Backend Required

Everything works without a backend:
- ✅ All data is mock/static
- ✅ State changes are local only
- ✅ No API calls made
- ✅ No database needed
- ✅ Instant page loads

Perfect for:
- UI/UX testing
- Client demos
- Design approval
- Frontend development
- Prototyping

## 📝 Notes

- All existing files remain unchanged
- MVP lives in `/mvp` route
- Original demo still accessible at `/`
- Shared components reused (UI primitives, theme, i18n)
- Production-ready code structure
- Easy to connect real backend later

## 🎨 Customization

To modify colors, edit:
```css
/* app/globals.css */
:root {
  --primary: 142 71 73%; /* Adjust hue/saturation/lightness */
}
```

To add new pages, follow existing pattern:
```typescript
// app/mvp/new-page/page.tsx
export default function NewPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Your content */}
    </div>
  )
}
```

Then add to sidebar:
```typescript
// components/mvp/sidebar.tsx
const navigation = [
  // ... existing items
  { name: "New Page", href: "/mvp/new-page", icon: IconName },
]
```

---

**Ready to explore!** Navigate to http://localhost:3000/mvp/dashboard after running `pnpm dev` 🚀
