import type { BookingStatus, PaymentStatus, RefundStatus } from "@/types";
import { cn } from "@/lib/utils";

type StatusKind = BookingStatus | PaymentStatus | RefundStatus | string;

function badgeClass(status: StatusKind): string {
  const normalized = String(status).toLowerCase();
  if (
    ["confirmed", "paid", "completed", "approved", "processed", "published", "resolved"].includes(
      normalized,
    )
  ) {
    return "badge badge--success";
  }
  if (
    ["pending", "new", "requested", "cancellation_requested", "in_progress", "draft"].includes(
      normalized,
    )
  ) {
    return "badge badge--warning";
  }
  if (["rejected", "cancelled", "failed", "no_show", "disabled"].includes(normalized)) {
    return "badge badge--danger";
  }
  if (["refunded", "partially_refunded"].includes(normalized)) {
    return "badge badge--soft";
  }
  return "badge badge--soft";
}

function label(status: StatusKind): string {
  return String(status)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

interface StatusBadgeProps {
  status: StatusKind;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return <span className={cn(badgeClass(status), className)}>{label(status)}</span>;
}