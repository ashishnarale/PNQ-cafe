import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  BadgePercent,
  BarChart3,
  Bell,
  CalendarCheck,
  Clock,
  CreditCard,
  Gift,
  Images,
  LayoutDashboard,
  MessageSquare,
  Newspaper,
  RotateCcw,
  ScrollText,
  Settings,
  Shield,
  Star,
  UserCog,
  Users,
  UtensilsCrossed,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  CalendarCheck,
  Armchair,
  Clock,
  Users,
  UtensilsCrossed,
  Images,
  BadgePercent,
  Newspaper,
  Star,
  MessageSquare,
  Gift,
  CreditCard,
  RotateCcw,
  BarChart3,
  Shield,
  ScrollText,
  Bell,
  Settings,
  UserCog,
};

export function getAdminIcon(name: string): LucideIcon {
  return iconMap[name] ?? LayoutDashboard;
}