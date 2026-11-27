import type { Metadata } from "next";
import { SafeImage as Image } from "@/components/common/SafeImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogBySlug, getRelatedPosts } from "@/data/blogs";
import { formatDateLabel } from "@/lib/utils";
import styles from "./blogDetail.module.css";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.filter((p) => p.status === "published").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article" };
  return {
    title: post.seoTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, alt: post.title }],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug);

  return (
    <article>
      <section className={styles.hero}>
        <Image src={post.coverImage} alt={post.title} fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.overlay} />
        <div className={`container ${styles.heroContent}`}>
          <span className="eyebrow">{post.category}</span>
          <h1>{post.title}</h1>
          <p>
            {post.author} · {formatDateLabel(post.publishedAt)} · Demo Content
          </p>
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.content}`}>
          {post.content.split("\n").map((line, index) => {
            if (line.startsWith("## ")) return <h2 key={index}>{line.replace("## ", "")}</h2>;
            if (line.startsWith("### ")) return <h3 key={index}>{line.replace("### ", "")}</h3>;
            if (line.startsWith("- ")) return <li key={index}>{line.replace("- ", "")}</li>;
            if (!line.trim()) return null;
            return <p key={index}>{line}</p>;
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className={styles.relatedTitle}>Related Articles</h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <Link key={item.id} href={`/blog/${item.slug}`} className={styles.relatedCard}>
                <div className={styles.relatedImage}>
                  <Image src={item.coverImage} alt={item.title} fill sizes="320px" className={styles.cover} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
