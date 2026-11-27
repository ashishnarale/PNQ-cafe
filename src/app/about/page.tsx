"use client";

import { SafeImage as Image } from "@/components/common/SafeImage";
import { useApp } from "@/context/AppProviders";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/common/Button";
import styles from "./about.module.css";

export default function AboutPage() {
  const { dictionary } = useApp();
  const a = dictionary.about;

  const blocks = [
    { title: a.storyTitle, text: a.storyText, image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&q=80", alt: "Cafe counter and espresso bar" },
    { title: a.philosophyTitle, text: a.philosophyText, image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&q=80", alt: "Coffee beans and brewing tools" },
    { title: a.coffeeTitle, text: a.coffeeText, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80", alt: "Latte art in ceramic cup" },
    { title: a.foodTitle, text: a.foodText, image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80", alt: "Elegant plated cafe food" },
    { title: a.ambienceTitle, text: a.ambienceText, image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80", alt: "Warm cafe seating ambience" },
    { title: a.loveTitle, text: a.loveText, image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200&q=80", alt: "Guests enjoying cafe conversation" },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{a.title}</h1>
            <p>{a.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {blocks.map((block, index) => (
            <Reveal key={block.title} className={`${styles.block} ${index % 2 ? styles.reverse : ""}`}>
              <div className={styles.media}>
                <Image src={block.image} alt={block.alt} fill sizes="(max-width: 900px) 100vw, 50vw" className={styles.image} />
              </div>
              <div>
                <h2>{block.title}</h2>
                <p>{block.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`section ${styles.cta}`}>
        <div className="container">
          <Reveal className={styles.ctaInner}>
            <h2>{a.ctaTitle}</h2>
            <p>{a.ctaText}</p>
            <div className={styles.actions}>
              <Button href="/menu" variant="gold">
                {dictionary.common.exploreMenu}
              </Button>
              <Button href="/booking" variant="secondary" className={styles.lightBtn}>
                {dictionary.common.bookTable}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
