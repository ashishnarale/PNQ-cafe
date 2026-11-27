"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { AdminRole, CurrencyCode, Locale } from "@/types";
import { getDictionary, type Dictionary } from "@/i18n";
import { siteConfig } from "@/config/site";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  role: AdminRole;
  setRole: (role: AdminRole) => void;
  dictionary: Dictionary;
}

const AppContext = createContext<AppContextValue | null>(null);

const LOCALE_KEY = "cafepnq_locale";
const CURRENCY_KEY = "cafepnq_currency";
const ROLE_KEY = "cafepnq_admin_role";

type PrefKey = typeof LOCALE_KEY | typeof CURRENCY_KEY | typeof ROLE_KEY;

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readStorage(key: PrefKey): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: PrefKey, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
  emit();
}

function getLocaleSnapshot(): Locale {
  const value = readStorage(LOCALE_KEY);
  return value && ["en", "hi", "mr"].includes(value) ? (value as Locale) : siteConfig.defaultLocale;
}

function getCurrencySnapshot(): CurrencyCode {
  const value = readStorage(CURRENCY_KEY);
  return value && ["INR", "USD", "EUR", "GBP"].includes(value)
    ? (value as CurrencyCode)
    : siteConfig.defaultCurrency;
}

function getRoleSnapshot(): AdminRole {
  const value = readStorage(ROLE_KEY);
  return value && ["owner", "staff"].includes(value) ? (value as AdminRole) : "owner";
}

export function AppProviders({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocaleSnapshot, () => siteConfig.defaultLocale);
  const currency = useSyncExternalStore(
    subscribe,
    getCurrencySnapshot,
    () => siteConfig.defaultCurrency,
  );
  const role = useSyncExternalStore(subscribe, getRoleSnapshot, () => "owner" as AdminRole);

  const setLocale = useCallback((next: Locale) => {
    writeStorage(LOCALE_KEY, next);
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    writeStorage(CURRENCY_KEY, next);
  }, []);

  const setRole = useCallback((next: AdminRole) => {
    writeStorage(ROLE_KEY, next);
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      currency,
      setCurrency,
      role,
      setRole,
      dictionary: getDictionary(locale),
    }),
    [locale, setLocale, currency, setCurrency, role, setRole],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProviders");
  }
  return ctx;
}
