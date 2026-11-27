export const siteConfig = {
  name: "Cafe PNQ",
  tagline: "Where Every Cup Tells a Story.",
  description:
    "Discover exceptional coffee, delicious food, and memorable moments at Cafe PNQ.",
  url: "https://cafe-pnq.vercel.app",
  demoNotice:
    "Demo frontend only. Content and bookings are simulated and not saved to a live server.",
  contact: {
    address: "[Address placeholder – update with verified location]",
    phone: "[Phone placeholder]",
    email: "[Email placeholder]",
    whatsapp: "[WhatsApp placeholder]",
    hours: [
      { day: "Monday – Friday", time: "8:00 AM – 10:00 PM" },
      { day: "Saturday – Sunday", time: "9:00 AM – 11:00 PM" },
    ],
  },
  social: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
    youtube: "#",
  },
  defaultLocale: "en" as const,
  defaultCurrency: "INR" as const,
};

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/menu", key: "menu" },
  { href: "/gallery", key: "gallery" },
  { href: "/booking", key: "booking" },
  { href: "/offers", key: "offers" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export const adminNavOwner = [
  { href: "/admin", key: "dashboard", icon: "LayoutDashboard" },
  { href: "/admin/bookings", key: "bookings", icon: "CalendarCheck" },
  { href: "/admin/tables", key: "tables", icon: "Armchair" },
  { href: "/admin/timeslots", key: "timeslots", icon: "Clock" },
  { href: "/admin/customers", key: "customers", icon: "Users" },
  { href: "/admin/menu", key: "menu", icon: "UtensilsCrossed" },
  { href: "/admin/gallery", key: "gallery", icon: "Images" },
  { href: "/admin/offers", key: "offers", icon: "BadgePercent" },
  { href: "/admin/blog", key: "blog", icon: "Newspaper" },
  { href: "/admin/reviews", key: "reviews", icon: "Star" },
  { href: "/admin/enquiries", key: "enquiries", icon: "MessageSquare" },
  { href: "/admin/loyalty", key: "loyalty", icon: "Gift" },
  { href: "/admin/payments", key: "payments", icon: "CreditCard" },
  { href: "/admin/refunds", key: "refunds", icon: "RotateCcw" },
  { href: "/admin/analytics", key: "analytics", icon: "BarChart3" },
  { href: "/admin/staff", key: "staff", icon: "Shield" },
  { href: "/admin/activity", key: "activity", icon: "ScrollText" },
  { href: "/admin/notifications", key: "notifications", icon: "Bell" },
  { href: "/admin/settings", key: "settings", icon: "Settings" },
  { href: "/admin/profile", key: "profile", icon: "UserCog" },
] as const;

export const adminNavStaff = [
  { href: "/admin", key: "dashboard", icon: "LayoutDashboard" },
  { href: "/admin/bookings", key: "bookings", icon: "CalendarCheck" },
  { href: "/admin/tables", key: "tables", icon: "Armchair" },
  { href: "/admin/timeslots", key: "timeslots", icon: "Clock" },
  { href: "/admin/customers", key: "customers", icon: "Users" },
  { href: "/admin/reviews", key: "reviews", icon: "Star" },
  { href: "/admin/enquiries", key: "enquiries", icon: "MessageSquare" },
  { href: "/admin/notifications", key: "notifications", icon: "Bell" },
  { href: "/admin/profile", key: "profile", icon: "UserCog" },
] as const;
