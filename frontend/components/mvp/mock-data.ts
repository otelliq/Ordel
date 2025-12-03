export type OrderStatus = "pending" | "confirmed" | "delivered"

export interface OrderItem {
  id: string
  product: string
  size: string
  qty: number
  price: number
}

export interface Order {
  id: string
  customer: string
  phone: string
  city: string
  address: string
  total: number
  status: OrderStatus
  createdAt: string
  source: "whatsapp" | "instagram" | "manual"
  items: OrderItem[]
}

export interface InsightStat {
  label: string
  value: string
  change: string
  trend: "up" | "down"
}

export const mockOrders: Order[] = [
  {
    id: "ORD-1024",
    customer: "Sara L.",
    phone: "0612-334455",
    city: "Casablanca",
    address: "45 Rue Ibn Sina",
    total: 1390,
    status: "pending",
    createdAt: "2025-12-02T10:15:00Z",
    source: "whatsapp",
    items: [
      { id: "1", product: "Adidas Samba Noir", size: "41", qty: 1, price: 750 },
      { id: "2", product: "Nike Air Zoom", size: "40", qty: 1, price: 640 },
    ],
  },
  {
    id: "ORD-1023",
    customer: "Amine B.",
    phone: "0677-887766",
    city: "Rabat",
    address: "2 Avenue Hassan II",
    total: 520,
    status: "confirmed",
    createdAt: "2025-12-02T09:40:00Z",
    source: "instagram",
    items: [{ id: "1", product: "Jordan 1 Mid", size: "43", qty: 1, price: 520 }],
  },
  {
    id: "ORD-1022",
    customer: "Fatima Z.",
    phone: "0655-998877",
    city: "Marrakech",
    address: "Lot El Menzeh",
    total: 880,
    status: "delivered",
    createdAt: "2025-12-01T17:05:00Z",
    source: "whatsapp",
    items: [
      { id: "1", product: "New Balance 550", size: "39", qty: 1, price: 880 },
    ],
  },
]

export const insightStats: InsightStat[] = [
  { label: "Orders today", value: "48", change: "+12% vs yesterday", trend: "up" },
  { label: "Average processing", value: "2m 11s", change: "-36% manual time", trend: "up" },
  { label: "Delivery success", value: "96%", change: "+4% week-over-week", trend: "up" },
  { label: "Returns", value: "1.8%", change: "-0.6% vs last week", trend: "down" },
]

export const onboardingSteps = [
  {
    id: 1,
    title: "Connect WhatsApp",
    description: "Pick 360dialog, Twilio or the official Meta API. Paste the generated API key to secure the connection.",
    actionLabel: "Copy Webhook URL",
  },
  {
    id: 2,
    title: "Send test message",
    description: "Forward a real customer message to the new number. We'll parse it live to confirm everything works.",
    actionLabel: "View Parsing Log",
  },
  {
    id: 3,
    title: "Invite your team",
    description: "Add fulfillment teammates so they can track statuses, exports and delivery follow-ups.",
    actionLabel: "Send Invites",
  },
]

export const providerBadges = [
  { name: "360dialog", status: "Connected", accent: "bg-emerald-500/15 text-emerald-500" },
  { name: "Twilio", status: "Not linked", accent: "bg-amber-500/15 text-amber-500" },
  { name: "Meta Cloud", status: "Available", accent: "bg-primary/15 text-primary" },
]

// Products
export interface Product {
  id: string
  name: string
  brand: string
  category: string
  price: number
  stock: number
  sizes: string[]
  image?: string
  createdAt: string
}

export const mockProducts: Product[] = [
  {
    id: "PRD-001",
    name: "Samba Noir",
    brand: "Adidas",
    category: "Sneakers",
    price: 750,
    stock: 15,
    sizes: ["39", "40", "41", "42", "43"],
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&h=500&fit=crop",
    createdAt: "2025-11-15T10:00:00Z"
  },
  {
    id: "PRD-002",
    name: "Air Zoom",
    brand: "Nike",
    category: "Running",
    price: 640,
    stock: 8,
    sizes: ["39", "40", "41", "42"],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    createdAt: "2025-11-10T14:30:00Z"
  },
  {
    id: "PRD-003",
    name: "Jordan 1 Mid",
    brand: "Nike",
    category: "Sneakers",
    price: 520,
    stock: 12,
    sizes: ["40", "41", "42", "43", "44"],
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500&h=500&fit=crop",
    createdAt: "2025-11-08T09:15:00Z"
  },
  {
    id: "PRD-004",
    name: "New Balance 550",
    brand: "New Balance",
    category: "Casual",
    price: 880,
    stock: 6,
    sizes: ["38", "39", "40", "41"],
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&h=500&fit=crop",
    createdAt: "2025-11-20T11:45:00Z"
  },
  {
    id: "PRD-005",
    name: "Air Force 1",
    brand: "Nike",
    category: "Casual",
    price: 695,
    stock: 20,
    sizes: ["39", "40", "41", "42", "43", "44"],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
    createdAt: "2025-10-25T16:20:00Z"
  },
  {
    id: "PRD-006",
    name: "Yeezy Boost 350",
    brand: "Adidas",
    category: "Sneakers",
    price: 1200,
    stock: 3,
    sizes: ["40", "41", "42", "43"],
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=500&fit=crop",
    createdAt: "2025-11-18T13:00:00Z"
  },
  {
    id: "PRD-007",
    name: "Chuck Taylor",
    brand: "Converse",
    category: "Casual",
    price: 380,
    stock: 25,
    sizes: ["38", "39", "40", "41", "42", "43"],
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500&h=500&fit=crop",
    createdAt: "2025-10-30T10:30:00Z"
  },
  {
    id: "PRD-008",
    name: "Puma Suede Classic",
    brand: "Puma",
    category: "Casual",
    price: 450,
    stock: 18,
    sizes: ["39", "40", "41", "42", "43"],
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=500&h=500&fit=crop",
    createdAt: "2025-11-05T15:10:00Z"
  },
]

// Customers
export interface Customer {
  id: string
  name: string
  phone: string
  city: string
  email?: string
  totalOrders: number
  totalSpent: number
  joinedAt: string
  lastOrderAt: string
  status: "active" | "inactive" | "vip"
}

export const mockCustomers: Customer[] = [
  {
    id: "CUST-001",
    name: "Sara L.",
    phone: "0612-334455",
    city: "Casablanca",
    email: "sara.l@email.com",
    totalOrders: 5,
    totalSpent: 3450,
    joinedAt: "2025-10-15T10:00:00Z",
    lastOrderAt: "2025-12-02T10:15:00Z",
    status: "vip"
  },
  {
    id: "CUST-002",
    name: "Amine B.",
    phone: "0677-887766",
    city: "Rabat",
    email: "amine.b@email.com",
    totalOrders: 3,
    totalSpent: 1560,
    joinedAt: "2025-11-01T14:30:00Z",
    lastOrderAt: "2025-12-02T09:40:00Z",
    status: "active"
  },
  {
    id: "CUST-003",
    name: "Fatima Z.",
    phone: "0655-998877",
    city: "Marrakech",
    totalOrders: 2,
    totalSpent: 1760,
    joinedAt: "2025-11-10T09:15:00Z",
    lastOrderAt: "2025-12-01T17:05:00Z",
    status: "active"
  },
  {
    id: "CUST-004",
    name: "Hassan M.",
    phone: "0623-445566",
    city: "Casablanca",
    email: "hassan.m@email.com",
    totalOrders: 8,
    totalSpent: 5200,
    joinedAt: "2025-09-20T11:00:00Z",
    lastOrderAt: "2025-11-28T14:30:00Z",
    status: "vip"
  },
  {
    id: "CUST-005",
    name: "Nadia K.",
    phone: "0644-556677",
    city: "Tangier",
    totalOrders: 1,
    totalSpent: 695,
    joinedAt: "2025-11-25T16:45:00Z",
    lastOrderAt: "2025-11-25T16:45:00Z",
    status: "active"
  },
]
