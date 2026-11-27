"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useApp } from "@/context/AppProviders";
import { Button } from "@/components/common/Button";
import styles from "./Hero.module.css";

export function Hero() {
  const { dictionary } = useApp();
  const reduce = useReducedMotion();

  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className={styles.hero} aria-label="Cafe PNQ hero">
      <div
        className={styles.media}
        role="img"
        aria-label="Warm luxury cafe interior with golden pendant lights, wooden counter, and a barista preparing coffee"
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={`container ${styles.content}`}>
        <motion.p className={styles.brand} {...fade(0.05)}>
          {dictionary.brand}
        </motion.p>
        <motion.h1 {...fade(0.15)}>{dictionary.tagline}</motion.h1>
        <motion.p className={styles.desc} {...fade(0.28)}>
          {dictionary.description}
        </motion.p>
        <motion.div className={styles.actions} {...fade(0.4)}>
          <Button href="/menu" variant="gold" size="lg">
            {dictionary.common.exploreMenu}
          </Button>
          <Button href="/booking" variant="secondary" size="lg" className={styles.ghostOnDark}>
            {dictionary.common.bookTable}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
