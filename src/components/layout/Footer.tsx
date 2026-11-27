"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Share2 } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { siteConfig, navLinks } from "@/config/site";
import styles from "./Footer.module.css";

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram" },
  { href: siteConfig.social.facebook, label: "Facebook" },
  { href: siteConfig.social.twitter, label: "Twitter" },
  { href: siteConfig.social.youtube, label: "YouTube" },
];

export function Footer() {
  const pathname = usePathname();
  const { dictionary } = useApp();

  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <p className={styles.brand}>{dictionary.brand}</p>
          <p className={styles.tagline}>{dictionary.tagline}</p>
          <p className={styles.note}>{dictionary.footer.demo}</p>
        </div>

        <div>
          <h3>{dictionary.footer.explore}</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  {dictionary.nav[link.key as keyof typeof dictionary.nav]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>{dictionary.footer.visit}</h3>
          <ul className={styles.visit}>
            <li>{siteConfig.contact.address}</li>
            <li>{siteConfig.contact.phone}</li>
            <li>{siteConfig.contact.email}</li>
          </ul>
        </div>

        <div>
          <h3>{dictionary.footer.follow}</h3>
          <div className={styles.social}>
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} aria-label={item.label} title={item.label}>
                <Share2 size={16} />
              </a>
            ))}
          </div>
          <Link href="/admin" className={styles.adminLink}>
            {dictionary.nav.admin}
          </Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          © {new Date().getFullYear()} {dictionary.brand}. {dictionary.footer.rights}
        </div>
      </div>
    </footer>
  );
}
