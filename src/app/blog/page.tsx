"use client";

import { useMemo, useState } from "react";
import { SafeImage as Image } from "@/components/common/SafeImage";
import Link from "next/link";
import { useApp } from "@/context/AppProviders";
import { blogPosts } from "@/data/blogs";
import { Reveal } from "@/components/common/Reveal";
import { formatDateLabel } from "@/lib/utils";
import styles from "./blog.module.css";

export default function BlogPage() {
  const { dictionary } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    [],
  );

  const posts = useMemo(() => {
    return blogPosts
      .filter((p) => p.status === "published")
      .filter((p) => (category === "all" ? true : p.category === category))
      .filter((p) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      });
  }, [query, category]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{dictionary.blog.title}</h1>
            <p>{dictionary.blog.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.controls}>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dictionary.blog.searchPlaceholder}
              aria-label={dictionary.common.search}
            />
            <div className={styles.filters}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={category === cat ? styles.active : undefined}
                  onClick={() => setCategory(cat)}
                >
                  {cat === "all" ? dictionary.blog.allCategories : cat}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.grid}>
            {posts.map((post, i) => (
              <Reveal key={post.id} delay={(i % 3) * 0.05} className={styles.card}>
                <Link href={`/blog/${post.slug}`}>
                  <div className={styles.image}>
                    <Image src={post.coverImage} alt={post.title} fill sizes="380px" className={styles.cover} />
                  </div>
                  <div className={styles.body}>
                    <span className="eyebrow">{post.category}</span>
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    <div className={styles.meta}>
                      <span>{formatDateLabel(post.publishedAt)}</span>
                      <span>{dictionary.common.readMore}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
