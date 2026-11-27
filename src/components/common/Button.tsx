"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import styles from "./Button.module.css";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "gold";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  type = "button",
  disabled,
  className,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(styles.button, styles[variant], styles[size], className);

  if (href) {
    return (
      <motion.div whileHover={{ y: disabled ? 0 : -2 }} whileTap={{ scale: disabled ? 1 : 0.98 }}>
        <Link
          href={href}
          className={classes}
          aria-label={ariaLabel}
          aria-disabled={disabled}
          onClick={onClick}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {children}
    </motion.button>
  );
}
