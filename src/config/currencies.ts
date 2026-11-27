import type { CurrencyCode } from "@/types";

/**
 * Demo conversion rates relative to INR.
 * Approximate frontend-only values — not live exchange rates.
 * Converted prices are for display preview only.
 */
export const currencyConfig: Record<
  CurrencyCode,
  {
    code: CurrencyCode;
    symbol: string;
    label: string;
    rateFromInr: number;
  }
> = {
  INR: { code: "INR", symbol: "₹", label: "Indian Rupee", rateFromInr: 1 },
  USD: { code: "USD", symbol: "$", label: "US Dollar", rateFromInr: 0.012 },
  EUR: { code: "EUR", symbol: "€", label: "Euro", rateFromInr: 0.011 },
  GBP: { code: "GBP", symbol: "£", label: "British Pound", rateFromInr: 0.0095 },
};

export const currencyCodes = Object.keys(currencyConfig) as CurrencyCode[];

export function convertFromInr(amountInr: number, currency: CurrencyCode): number {
  const rate = currencyConfig[currency].rateFromInr;
  return Math.round(amountInr * rate * 100) / 100;
}

export function formatPrice(amountInr: number, currency: CurrencyCode): string {
  const { symbol } = currencyConfig[currency];
  if (currency === "INR") {
    return `${symbol}${amountInr.toLocaleString("en-IN")}`;
  }
  const converted = convertFromInr(amountInr, currency);
  return `${symbol}${converted.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
