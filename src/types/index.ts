export type Locale = "en" | "hi" | "mr";
export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP";
export type AdminRole = "owner" | "staff";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "cancellation_requested"
  | "cancelled"
  | "completed"
  | "no_show";

export type MenuCategory =
  | "coffee"
  | "hot_beverages"
  | "cold_beverages"
  | "breakfast"
  | "snacks"
  | "main_course"
  | "desserts"
  | "special_items";

export type GalleryCategory =
  | "interior"
  | "coffee"
  | "food"
  | "events"
  | "customer_experience"
  | "video";

export type MembershipLevel = "silver" | "gold" | "platinum";

export type EnquiryCategory =
  | "general"
  | "birthday"
  | "private_events"
  | "group_reservations"
  | "collaboration"
  | "other";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "partially_refunded";
export type RefundStatus = "requested" | "approved" | "rejected" | "processed";
export type TableStatus = "available" | "occupied" | "reserved" | "disabled";
export type OfferDiscountType = "percentage" | "fixed";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceInr: number;
  category: MenuCategory;
  image: string;
  isBestseller?: boolean;
  isRecommended?: boolean;
  isAvailable: boolean;
  isFeatured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  type: "image" | "video";
  isPublished: boolean;
  order: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  author: string;
  publishedAt: string;
  tags: string[];
  seoTitle?: string;
  metaDescription?: string;
  isFeatured?: boolean;
  status: "draft" | "published";
}

export interface Booking {
  id: string;
  reference: string;
  customerName: string;
  mobile: string;
  email?: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequest?: string;
  status: BookingStatus;
  tableId?: string;
  tableNumber?: string;
  createdAt: string;
  customerId?: string;
}

export interface CafeTable {
  id: string;
  number: string;
  capacity: number;
  status: TableStatus;
  location: string;
  notes?: string;
}

export interface TimeSlot {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
  maxCapacity: number;
  durationMinutes: number;
  cleaningBufferMinutes: number;
  isEnabled: boolean;
}

export interface Customer {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  loyaltyPoints: number;
  membership: MembershipLevel;
  totalBookings: number;
  joinedAt: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discountType: OfferDiscountType;
  discountValue: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  code?: string;
  image?: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  isPublished: boolean;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  mobile: string;
  category: EnquiryCategory;
  message: string;
  createdAt: string;
  status: "new" | "in_progress" | "resolved";
}

export interface Payment {
  id: string;
  bookingId: string;
  customerName: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  date: string;
}

export interface Refund {
  id: string;
  paymentId: string;
  bookingId: string;
  customerName: string;
  amount: number;
  status: RefundStatus;
  reason: string;
  requestedAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
}

export interface ActivityLog {
  id: string;
  user: string;
  role: AdminRole | "system";
  action: string;
  module: string;
  date: string;
  time: string;
}

export interface NotificationItem {
  id: string;
  type:
    | "new_booking"
    | "booking_approval"
    | "booking_rejection"
    | "cancellation_request"
    | "payment_update"
    | "refund_update"
    | "customer_enquiry";
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export interface LoyaltyReward {
  id: string;
  title: string;
  pointsRequired: number;
  description: string;
}

export interface DemoBookingSubmission {
  fullName: string;
  mobile: string;
  email?: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequest?: string;
}
