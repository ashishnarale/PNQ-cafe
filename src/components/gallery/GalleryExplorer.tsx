"use client";

import { useEffect, useMemo, useState } from "react";
import { SafeImage as Image } from "@/components/common/SafeImage";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { galleryItems } from "@/data/gallery";
import type { GalleryCategory } from "@/types";
import { Reveal } from "@/components/common/Reveal";
import styles from "./GalleryExplorer.module.css";

const categories: Array<GalleryCategory | "all"> = [
  "all",
  "interior",
  "coffee",
  "food",
  "events",
  "customer_experience",
  "video",
];

export function GalleryExplorer() {
  const { dictionary } = useApp();
  const [category, setCategory] = useState<GalleryCategory | "all">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = useMemo(() => {
    const published = galleryItems.filter((g) => g.isPublished && g.type === "image");
    if (category === "all") return published;
    if (category === "video") return [];
    return published.filter((g) => g.category === category);
  }, [category]);

  const videos = useMemo(
    () => galleryItems.filter((g) => g.isPublished && g.type === "video"),
    [],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft")
        setActiveIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, images.length]);

  return (
    <div>
      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={category === cat ? styles.active : undefined}
            onClick={() => setCategory(cat)}
          >
            {cat === "all" ? dictionary.gallery.all : dictionary.gallery.categories[cat]}
          </button>
        ))}
      </div>

      {category !== "video" ? (
        <div className={styles.grid}>
          {images.map((item, index) => (
            <Reveal key={item.id} delay={(index % 6) * 0.04}>
              <button
                type="button"
                className={styles.item}
                onClick={() => setActiveIndex(index)}
                aria-label={`Open ${item.title}`}
              >
                <Image src={item.src} alt={item.alt} fill sizes="360px" className={styles.cover} />
                <span className={styles.caption}>{item.title}</span>
              </button>
            </Reveal>
          ))}
        </div>
      ) : null}

      {(category === "all" || category === "video") && (
        <div className={styles.videoSection}>
          <h2>{dictionary.gallery.videoSection}</h2>
          <div className={styles.videoGrid}>
            {videos.map((video) => (
              <Reveal key={video.id} className={styles.videoCard}>
                <div className={styles.videoThumb}>
                  <Image src={video.src} alt={video.alt} fill sizes="400px" className={styles.cover} />
                  <span className={styles.play}>
                    <Play size={22} fill="currentColor" />
                  </span>
                </div>
                <h3>{video.title}</h3>
                <p className="badge badge--soft">{dictionary.demoBadge}</p>
              </Reveal>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {activeIndex !== null && images[activeIndex] ? (
          <motion.div
            className={styles.lightbox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={images[activeIndex].title}
          >
            <button type="button" className={styles.close} onClick={() => setActiveIndex(null)} aria-label={dictionary.common.close}>
              <X size={20} />
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => setActiveIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length))}
              aria-label={dictionary.common.previous}
            >
              <ChevronLeft size={22} />
            </button>
            <motion.div
              key={images[activeIndex].id}
              className={styles.lightboxMedia}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="90vw"
                className={styles.cover}
              />
            </motion.div>
            <button
              type="button"
              className={`${styles.navBtn} ${styles.next}`}
              onClick={() => setActiveIndex((i) => (i === null ? i : (i + 1) % images.length))}
              aria-label={dictionary.common.next}
            >
              <ChevronRight size={22} />
            </button>
            <p className={styles.lightboxCaption}>
              {images[activeIndex].title} — {dictionary.gallery.lightboxHint}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
