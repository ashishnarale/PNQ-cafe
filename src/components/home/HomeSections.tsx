"use client";

import { SafeImage as Image } from "@/components/common/SafeImage";
import Link from "next/link";
import { Coffee, Leaf, Sparkles, HeartHandshake, MapPin, Phone, Mail } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { Price } from "@/components/common/Price";
import { menuItems } from "@/data/menu";
import { galleryItems } from "@/data/gallery";
import { blogPosts } from "@/data/blogs";
import { demoOffers, demoReviews } from "@/data/dashboard";
import { siteConfig } from "@/config/site";
import { formatDateLabel } from "@/lib/utils";
import styles from "./HomeSections.module.css";

export function HomeSections() {
  const { dictionary } = useApp();
  const featured = menuItems.filter((m) => m.isFeatured).slice(0, 4);
  const galleryPreview = galleryItems.filter((g) => g.type === "image").slice(0, 6);
  const posts = blogPosts.filter((p) => p.status === "published").slice(0, 3);
  const offers = demoOffers.filter((o) => o.isActive).slice(0, 2);

  const reasons = [
    { icon: Coffee, title: dictionary.home.why1Title, text: dictionary.home.why1Text },
    { icon: Leaf, title: dictionary.home.why2Title, text: dictionary.home.why2Text },
    { icon: Sparkles, title: dictionary.home.why3Title, text: dictionary.home.why3Text },
    { icon: HeartHandshake, title: dictionary.home.why4Title, text: dictionary.home.why4Text },
  ];

  return (
    <>
      <section className={`section ${styles.intro}`}>
        <div className={`container ${styles.introGrid}`}>
          <Reveal>
            <SectionHeading
              eyebrow={dictionary.brand}
              title={dictionary.home.introTitle}
              text={dictionary.home.introText}
            />
            <Button href="/about" variant="secondary">
              {dictionary.common.learnMore}
            </Button>
          </Reveal>
          <Reveal delay={0.1} className={styles.introMedia}>
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80"
              alt="Barista preparing specialty coffee"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.cover}
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              title={dictionary.home.featuredTitle}
              text={dictionary.home.featuredText}
            />
          </Reveal>
          <div className={styles.menuGrid}>
            {featured.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.05} className={styles.menuCard}>
                <div className={styles.menuImage}>
                  <Image src={item.image} alt={item.name} fill sizes="280px" className={styles.cover} />
                </div>
                <div className={styles.menuBody}>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <strong>
                    <Price amountInr={item.priceInr} showApproxNote={false} />
                  </strong>
                </div>
              </Reveal>
            ))}
          </div>
          <div className={styles.centerCta}>
            <Button href="/menu" variant="primary">
              {dictionary.common.exploreMenu}
            </Button>
          </div>
        </div>
      </section>

      <section className={`section ${styles.why}`}>
        <div className="container">
          <Reveal>
            <SectionHeading title={dictionary.home.whyTitle} align="center" />
          </Reveal>
          <div className={styles.whyGrid}>
            {reasons.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className={styles.whyCard}>
                <item.icon size={22} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.experience}`}>
        <div className={`container ${styles.experienceGrid}`}>
          <Reveal className={styles.experienceMedia}>
            <Image
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1200&q=80"
              alt="Quiet cafe seating with warm ambience"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className={styles.cover}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading
              title={dictionary.home.experienceTitle}
              text={dictionary.home.experienceText}
            />
            <Button href="/gallery" variant="gold">
              {dictionary.common.viewAll}
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              title={dictionary.home.offersTitle}
              text={dictionary.home.offersText}
            />
          </Reveal>
          <div className={styles.offerGrid}>
            {offers.map((offer, i) => (
              <Reveal key={offer.id} delay={i * 0.08} className={styles.offerCard}>
                {offer.image ? (
                  <div className={styles.offerImage}>
                    <Image src={offer.image} alt={offer.title} fill sizes="400px" className={styles.cover} />
                  </div>
                ) : null}
                <div className={styles.offerBody}>
                  <span className="badge badge--gold">{offer.code}</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className={styles.centerCta}>
            <Button href="/offers" variant="secondary">
              {dictionary.common.viewAll}
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              title={dictionary.home.galleryTitle}
              text={dictionary.home.galleryText}
            />
          </Reveal>
          <div className={styles.galleryGrid}>
            {galleryPreview.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.04} className={styles.galleryItem}>
                <Image src={item.src} alt={item.alt} fill sizes="300px" className={styles.cover} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.testimonials}`}>
        <div className="container">
          <Reveal>
            <SectionHeading title={dictionary.home.testimonialsTitle} align="center" />
          </Reveal>
          <div className={styles.testimonialGrid}>
            {demoReviews
              .filter((r) => r.isPublished)
              .slice(0, 3)
              .map((review, i) => (
                <Reveal key={review.id} delay={i * 0.06} className={styles.testimonialCard}>
                  <div className={styles.stars}>{"★".repeat(review.rating)}</div>
                  <p>“{review.comment}”</p>
                  <strong>{review.customerName}</strong>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.bookingCta}`}>
        <div className="container">
          <Reveal className={styles.bookingInner}>
            <h2>{dictionary.home.bookingCtaTitle}</h2>
            <p>{dictionary.home.bookingCtaText}</p>
            <Button href="/booking" variant="gold" size="lg">
              {dictionary.common.bookTable}
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading title={dictionary.home.blogTitle} text={dictionary.home.blogText} />
          </Reveal>
          <div className={styles.blogGrid}>
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.06} className={styles.blogCard}>
                <Link href={`/blog/${post.slug}`}>
                  <div className={styles.blogImage}>
                    <Image src={post.coverImage} alt={post.title} fill sizes="360px" className={styles.cover} />
                  </div>
                  <div className={styles.blogBody}>
                    <span className="eyebrow">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className={styles.meta}>{formatDateLabel(post.publishedAt)}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section section--tight ${styles.location}`}>
        <div className={`container ${styles.locationCard}`}>
          <Reveal>
            <SectionHeading title={dictionary.home.locationTitle} text={dictionary.home.locationText} />
            <ul className={styles.contactList}>
              <li>
                <MapPin size={18} /> {siteConfig.contact.address}
              </li>
              <li>
                <Phone size={18} /> {siteConfig.contact.phone}
              </li>
              <li>
                <Mail size={18} /> {siteConfig.contact.email}
              </li>
            </ul>
            <Button href="/contact" variant="primary">
              {dictionary.nav.contact}
            </Button>
          </Reveal>
          <Reveal delay={0.1} className={styles.mapPlaceholder}>
            <span>{dictionary.contact.map}</span>
          </Reveal>
        </div>
      </section>
    </>
  );
}
