"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Globe, Coins } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { navLinks } from "@/config/site";
import { localeLabels, locales } from "@/i18n";
import { currencyCodes, currencyConfig } from "@/config/currencies";
import { Button } from "@/components/common/Button";
import styles from "./Header.module.css";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { dictionary, locale, setLocale, currency, setCurrency } = useApp();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  if (pathname.startsWith("/admin")) return null;

  const label = (key: string) => dictionary.nav[key as keyof typeof dictionary.nav] ?? key;

  return (
    <header className={styles.header}>
      <div className={cn("container", styles.inner)}>
        <Link href="/" className={styles.brand} aria-label="Cafe PNQ home">
          <span className={styles.brandMark}>PNQ</span>
          <span className={styles.brandName}>{dictionary.brand}</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(styles.navLink, pathname === link.href && styles.active)}
            >
              {label(link.key)}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.selectWrap}>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label={dictionary.common.language}
              aria-expanded={langOpen}
              onClick={() => {
                setLangOpen((v) => !v);
                setCurrencyOpen(false);
              }}
            >
              <Globe size={16} />
              <span>{locale.toUpperCase()}</span>
            </button>
            <AnimatePresence>
              {langOpen ? (
                <motion.ul
                  className={styles.dropdown}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                >
                  {locales.map((code) => (
                    <li key={code}>
                      <button
                        type="button"
                        onClick={() => {
                          setLocale(code);
                          setLangOpen(false);
                        }}
                      >
                        {localeLabels[code]}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              ) : null}
            </AnimatePresence>
          </div>

          <div className={styles.selectWrap}>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label={dictionary.common.currency}
              aria-expanded={currencyOpen}
              onClick={() => {
                setCurrencyOpen((v) => !v);
                setLangOpen(false);
              }}
            >
              <Coins size={16} />
              <span>{currency}</span>
            </button>
            <AnimatePresence>
              {currencyOpen ? (
                <motion.ul
                  className={styles.dropdown}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                >
                  {currencyCodes.map((code) => (
                    <li key={code}>
                      <button
                        type="button"
                        onClick={() => {
                          setCurrency(code);
                          setCurrencyOpen(false);
                        }}
                      >
                        {currencyConfig[code].symbol} {code}
                      </button>
                    </li>
                  ))}
                </motion.ul>
              ) : null}
            </AnimatePresence>
          </div>

          <div className={styles.desktopCta}>
            <Button href="/account" variant="ghost" size="sm">
              {dictionary.nav.account}
            </Button>
            <Button href="/booking" variant="primary" size="sm">
              {dictionary.common.bookTable}
            </Button>
          </div>

          <button
            type="button"
            className={styles.menuToggle}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            className={styles.mobileNav}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            aria-label="Mobile"
          >
            <div className={styles.mobileInner}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(styles.mobileLink, pathname === link.href && styles.active)}
                >
                  {label(link.key)}
                </Link>
              ))}
              <Link href="/account" onClick={() => setOpen(false)} className={styles.mobileLink}>
                {dictionary.nav.account}
              </Link>
              <Button href="/booking" variant="gold" onClick={() => setOpen(false)}>
                {dictionary.common.bookTable}
              </Button>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
