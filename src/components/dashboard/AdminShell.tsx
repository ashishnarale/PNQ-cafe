"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronLeft, Home, Menu, X } from "lucide-react";
import { adminNavOwner, adminNavStaff } from "@/config/site";
import { useApp } from "@/context/AppProviders";
import { demoNotifications } from "@/data/dashboard";
import { cn } from "@/lib/utils";
import { getAdminIcon } from "./adminIcons";
import { adminNavLabels } from "./navLabels";
import styles from "./AdminShell.module.css";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, setRole } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = role === "owner" ? adminNavOwner : adminNavStaff;
  const unreadCount = useMemo(
    () => demoNotifications.filter((n) => !n.isRead).length,
    [],
  );

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={styles.shell}>
      <AnimatePresence>
        {sidebarOpen ? (
          <motion.button
            type="button"
            className={styles.backdrop}
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
          />
        ) : null}
      </AnimatePresence>

      <aside className={cn(styles.sidebar, sidebarOpen && styles.sidebarOpen)}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>CP</span>
          <div>
            <p className={styles.brandTitle}>Cafe PNQ</p>
            <p className={styles.brandSub}>Admin</p>
          </div>
        </div>

        <div className={styles.roleBox}>
          <p className={styles.roleLabel}>Demo role</p>
          <div className={styles.roleToggle}>
            <button
              type="button"
              className={cn(styles.roleBtn, role === "owner" && styles.roleBtnActive)}
              onClick={() => setRole("owner")}
            >
              Owner
            </button>
            <button
              type="button"
              className={cn(styles.roleBtn, role === "staff" && styles.roleBtnActive)}
              onClick={() => setRole("staff")}
            >
              Staff
            </button>
          </div>
          <p className={styles.roleNotice}>Demo role switch — frontend only, not secure</p>
        </div>

        <nav className={styles.nav} aria-label="Admin navigation">
          {navItems.map((item) => {
            const Icon = getAdminIcon(item.icon);
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(styles.navLink, active && styles.navLinkActive)}
                onClick={closeSidebar}
              >
                <Icon size={18} aria-hidden />
                <span>{adminNavLabels[item.key] ?? item.key}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <Link href="/" className={styles.footerLink} onClick={closeSidebar}>
            <Home size={16} aria-hidden />
            View site
          </Link>
          <Link
            href="/admin/notifications"
            className={styles.footerLink}
            onClick={closeSidebar}
          >
            <Bell size={16} aria-hidden />
            Notifications
            {unreadCount > 0 ? <span className={styles.badgeDot}>{unreadCount}</span> : null}
          </Link>
        </div>
      </aside>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label="Open admin menu"
            onClick={() => setSidebarOpen((v) => !v)}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <span className={styles.topRole}>Signed in as {role === "owner" ? "Owner" : "Staff"} (demo)</span>
          <Link href="/" className={styles.homeLink}>
            <ChevronLeft size={16} aria-hidden />
            Back to site
          </Link>
        </header>
        <motion.div
          className={styles.content}
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}