export type ResourceType = "turf" | "snooker" | "ps5";

export type Resource = {
  id: string;
  type: ResourceType;
  name: string;
  subtitle: string;
  hourlyRate: number; // in INR
};

export const resources: Resource[] = [
  { id: "turf-a", type: "turf", name: "Main Turf A", subtitle: "5v5 Football", hourlyRate: 1200 },
  { id: "turf-b", type: "turf", name: "Main Turf B", subtitle: "7v7 Football", hourlyRate: 1800 },
  { id: "snk-1", type: "snooker", name: "Table One", subtitle: "Pro Snooker", hourlyRate: 300 },
  { id: "snk-2", type: "snooker", name: "Table Two", subtitle: "Pro Snooker", hourlyRate: 300 },
  { id: "snk-3", type: "snooker", name: "Table Three", subtitle: "Pool 8-ball", hourlyRate: 250 },
  { id: "ps5-4", type: "ps5", name: "Console Station 4", subtitle: "PS5 + OLED", hourlyRate: 200 },
  { id: "ps5-5", type: "ps5", name: "Console Station 5", subtitle: "PS5 + Racing rig", hourlyRate: 300 },
];

export type SlotStatus = "available" | "booked" | "closed" | "mine";

export type Slot = {
  resourceId: string;
  hour: number;
  status: SlotStatus;
};

export const hours = [16, 17, 18, 19, 20, 21, 22, 23];

export const slots: Slot[] = resources.flatMap((r) =>
  hours.map((h) => {
    const seed = (r.id.charCodeAt(0) + h) % 7;
    let status: SlotStatus = "available";
    if (seed === 0) status = "booked";
    else if (seed === 1) status = "closed";
    else if (seed === 2 && r.id === "turf-a" && h === 21) status = "mine";
    return { resourceId: r.id, hour: h, status };
  }),
);

export type Booking = {
  id: string;
  resourceId: string;
  start: string;
  end: string;
  total: number;
  status: "upcoming" | "completed" | "cancelled";
};

export const myBookings: Booking[] = [
  { id: "b1", resourceId: "turf-a", start: "2026-06-23T21:00:00", end: "2026-06-23T22:00:00", total: 1200, status: "upcoming" },
  { id: "b2", resourceId: "ps5-4", start: "2026-06-25T19:00:00", end: "2026-06-25T21:00:00", total: 400, status: "upcoming" },
  { id: "b3", resourceId: "snk-1", start: "2026-06-18T20:00:00", end: "2026-06-18T21:30:00", total: 450, status: "completed" },
  { id: "b4", resourceId: "turf-b", start: "2026-06-12T18:00:00", end: "2026-06-12T19:00:00", total: 1800, status: "completed" },
];

export const me = {
  name: "Aarav Deshmukh",
  handle: "Aarav D",
  initials: "AD",
  points: 1240,
  streakDays: 7,
  rank: 12,
  referralCode: "ARENA-F29X1",
  membership: "Pro Monthly",
  level: 4,
  levelProgress: 0.8,
};

export const badges = [
  { id: "night-owl", name: "Night Owl", desc: "Booked 5 sessions after 10PM", unlocked: true },
  { id: "streaker", name: "Streaker", desc: "7-day booking streak", unlocked: true },
  { id: "ref-3", name: "Connector", desc: "Refer 3 friends who play", unlocked: true },
  { id: "century", name: "Century Club", desc: "Score 100+ in a snooker frame", unlocked: false },
  { id: "iron-foot", name: "Iron Foot", desc: "Book 20 turf hours in a month", unlocked: false },
  { id: "platinum", name: "Platinum", desc: "Reach 10,000 points", unlocked: false },
];

export const leaderboard = [
  { rank: 1, name: "Rohan Pawar", points: 8420 },
  { rank: 2, name: "Sneha Joshi", points: 7910 },
  { rank: 3, name: "Aman Patil", points: 6840 },
  { rank: 4, name: "Vikram Kale", points: 5710 },
  { rank: 5, name: "Diego Fernandes", points: 5320 },
  { rank: 6, name: "Yara Shaikh", points: 4800 },
  { rank: 7, name: "Tanmay Ade", points: 4150 },
  { rank: 8, name: "Priya Shah", points: 3720 },
  { rank: 9, name: "Neha Lele", points: 3210 },
  { rank: 10, name: "Mehul Chand", points: 2900 },
  { rank: 12, name: "Aarav Deshmukh (you)", points: 1240, isMe: true },
];

export const coupons = [
  { code: "SLACK40", desc: "40% off bookings before 4PM today", active: true, type: "slack" },
  { code: "WEEKDAY25", desc: "25% off Mon–Wed snooker tables", active: true, type: "slack" },
  { code: "NEWPLAYER", desc: "₹200 off first booking", active: true, type: "promo" },
];

export const memberships = [
  {
    name: "Casual",
    price: 0,
    perks: ["Pay per booking", "Earn 1pt per ₹10", "Access leaderboard"],
    cta: "Default plan",
  },
  {
    name: "Pro Monthly",
    price: 499,
    perks: ["10% off all bookings", "2x loyalty points", "Priority slack-hour coupons", "Cancel free up to 2h prior"],
    featured: true,
    cta: "Go Pro",
  },
  {
    name: "Squad Annual",
    price: 4999,
    perks: ["15% off all bookings", "3x loyalty points", "Free monthly turf hour", "Birthday booking on us"],
    cta: "Join Squad",
  },
];

export const adminKPIs = {
  revenueToday: 42000,
  revenueDelta: 0.124,
  occupancyToday: 0.84,
  repeatRate: 0.62,
  loyaltyIssued: 12500,
};

export const occupancyHeatmap = [
  [0.1, 0.15, 0.3, 0.5, 0.7, 0.9, 0.8, 0.5],
  [0.1, 0.2, 0.35, 0.55, 0.75, 0.95, 0.85, 0.6],
  [0.15, 0.2, 0.4, 0.6, 0.8, 1.0, 0.9, 0.65],
  [0.15, 0.25, 0.4, 0.55, 0.75, 0.9, 0.8, 0.55],
  [0.2, 0.3, 0.5, 0.7, 0.9, 1.0, 0.95, 0.7],
  [0.4, 0.5, 0.7, 0.85, 1.0, 1.0, 0.95, 0.75],
  [0.35, 0.45, 0.6, 0.75, 0.9, 0.95, 0.85, 0.6],
];

export const repeatCustomers = [
  { name: "Rohan Pawar", visits: 42, lastSeen: "2d", spend: 56800 },
  { name: "Sneha Joshi", visits: 38, lastSeen: "1d", spend: 51300 },
  { name: "Aman Patil", visits: 33, lastSeen: "5h", spend: 44700 },
  { name: "Vikram Kale", visits: 29, lastSeen: "1w", spend: 35400 },
  { name: "Diego Fernandes", visits: 24, lastSeen: "3d", spend: 29400 },
];

export type PaymentMode = "cash" | "upi" | "card" | "pay_later";
export type BookingSource = "online" | "walk-in";

export type AdminBookingRow = {
  id: string;
  customer: string;
  phone?: string;
  resource: string;
  time: string;
  status: "confirmed" | "pending" | "cancelled";
  source: BookingSource;
  paymentMode: PaymentMode;
  total: number;
};

export const adminBookingsFeed: AdminBookingRow[] = [
  { id: "ab1", customer: "Rohan P.", resource: "Main Turf A", time: "Today 19:00", status: "confirmed", source: "online", paymentMode: "upi", total: 1200 },
  { id: "ab2", customer: "Sneha J.", resource: "Table One", time: "Today 20:00", status: "pending", source: "online", paymentMode: "pay_later", total: 450 },
  { id: "ab3", customer: "Walk-in", resource: "Console Station 4", time: "Today 17:30", status: "confirmed", source: "walk-in", paymentMode: "cash", total: 300 },
  { id: "ab4", customer: "Aman P.", resource: "Main Turf B", time: "Tomorrow 18:00", status: "confirmed", source: "online", paymentMode: "card", total: 1800 },
  { id: "ab5", customer: "Diego F.", resource: "Table Three", time: "Tomorrow 21:00", status: "pending", source: "walk-in", paymentMode: "cash", total: 375 },
];

export const PAYMENT_LABEL: Record<PaymentMode, string> = {
  cash: "Cash",
  upi: "UPI",
  card: "Card",
  pay_later: "Pay later",
};

export const staffList = [
  { name: "Priya Shah", role: "admin", email: "priya@arena.com" },
  { name: "Tanmay Ade", role: "staff", email: "tanmay@arena.com" },
  { name: "Neha Lele", role: "staff", email: "neha@arena.com" },
];

export const resourceLabel: Record<ResourceType, string> = {
  turf: "Turf",
  snooker: "Snooker",
  ps5: "PS5",
};

// ─────────────────────────────────────────────
// Inventory / Mini-POS
// ─────────────────────────────────────────────

export type InventoryCategory = "snacks" | "drinks" | "accessories";

export type InventoryItem = {
  id: string;
  name: string;
  category: InventoryCategory;
  price: number; // INR
  stock: number;
  lowStockAt: number;
  sku: string;
};

export const inventory: InventoryItem[] = [
  { id: "i1", name: "Lays Classic Salted", category: "snacks", price: 20, stock: 42, lowStockAt: 10, sku: "SNK-LAY-CL" },
  { id: "i2", name: "Kurkure Masala Munch", category: "snacks", price: 20, stock: 28, lowStockAt: 10, sku: "SNK-KUR-MM" },
  { id: "i3", name: "Maggi Cup Noodles", category: "snacks", price: 40, stock: 18, lowStockAt: 8, sku: "SNK-MAG-CN" },
  { id: "i4", name: "Dairy Milk Silk", category: "snacks", price: 90, stock: 12, lowStockAt: 6, sku: "SNK-DMS-60" },
  { id: "i5", name: "Coca-Cola 500ml", category: "drinks", price: 40, stock: 36, lowStockAt: 12, sku: "DRK-CC-500" },
  { id: "i6", name: "Thums Up 750ml", category: "drinks", price: 50, stock: 6, lowStockAt: 12, sku: "DRK-TU-750" },
  { id: "i7", name: "Red Bull 250ml", category: "drinks", price: 125, stock: 24, lowStockAt: 8, sku: "DRK-RB-250" },
  { id: "i8", name: "Bisleri Water 1L", category: "drinks", price: 20, stock: 60, lowStockAt: 20, sku: "DRK-BIS-1L" },
  { id: "i9", name: "Amul Cold Coffee", category: "drinks", price: 35, stock: 0, lowStockAt: 8, sku: "DRK-AMC-CC" },
  { id: "i10", name: "Snooker Chalk (blue)", category: "accessories", price: 50, stock: 14, lowStockAt: 5, sku: "ACC-CHK-BL" },
  { id: "i11", name: "Cue Tip Replacement", category: "accessories", price: 80, stock: 9, lowStockAt: 4, sku: "ACC-TIP-9MM" },
  { id: "i12", name: "PS5 Controller Grip", category: "accessories", price: 250, stock: 4, lowStockAt: 3, sku: "ACC-PS5-GRP" },
];

export const CATEGORY_LABEL: Record<InventoryCategory, string> = {
  snacks: "Snacks",
  drinks: "Drinks",
  accessories: "Accessories",
};

export type InventorySale = {
  id: string;
  items: { itemId: string; name: string; qty: number; price: number }[];
  total: number;
  mode: PaymentMode;
  time: string;
  bookingId?: string;
};

// Mutable in-session log. Pushed to by the POS screen, read by Owner's Pulse.
export const inventorySales: InventorySale[] = [
  {
    id: "s1",
    items: [
      { itemId: "i5", name: "Coca-Cola 500ml", qty: 2, price: 40 },
      { itemId: "i1", name: "Lays Classic Salted", qty: 1, price: 20 },
    ],
    total: 100,
    mode: "cash",
    time: "Today 18:42",
  },
  {
    id: "s2",
    items: [
      { itemId: "i7", name: "Red Bull 250ml", qty: 1, price: 125 },
      { itemId: "i3", name: "Maggi Cup Noodles", qty: 2, price: 40 },
    ],
    total: 205,
    mode: "upi",
    time: "Today 19:10",
    bookingId: "ab1",
  },
  {
    id: "s3",
    items: [{ itemId: "i10", name: "Snooker Chalk (blue)", qty: 1, price: 50 }],
    total: 50,
    mode: "cash",
    time: "Today 20:05",
  },
];

export function posRevenueToday(): number {
  return inventorySales.reduce((sum, s) => sum + s.total, 0);
}
