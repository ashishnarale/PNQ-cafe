"use client";

import { useApp } from "@/context/AppProviders";
import { formatPrice } from "@/config/currencies";

interface PriceProps {
  amountInr: number;
  className?: string;
  showApproxNote?: boolean;
}

export function Price({ amountInr, className, showApproxNote = true }: PriceProps) {
  const { currency, dictionary } = useApp();
  const formatted = formatPrice(amountInr, currency);

  return (
    <span className={className}>
      {formatted}
      {currency !== "INR" && showApproxNote ? (
        <span style={{ display: "block", fontSize: "0.72rem", color: "var(--color-muted)", fontWeight: 400 }}>
          {dictionary.common.approxConversion}
        </span>
      ) : null}
    </span>
  );
}
