import type { BlogPost } from "@/types";

/** Demo blog posts — sample content for frontend prototype. */
export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "art-of-the-perfect-flat-white",
    title: "The Art of the Perfect Flat White",
    excerpt:
      "A quiet look at milk texture, espresso balance, and why the flat white remains a cafe classic.",
    content: `
## Demo Article

This is sample content for the Cafe PNQ journal. In a future phase, articles will be managed from the admin dashboard.

A great flat white begins with a carefully pulled double espresso and milk textured to a glossy microfoam. The goal is balance — sweetness, body, and a clean finish.

### What to notice
- Espresso depth without bitterness
- Silky milk that integrates, not floats
- A cup temperature that invites slow sipping

Use this article as a placeholder while real editorial content is prepared.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&q=80",
    category: "Coffee Craft",
    author: "[Author Placeholder]",
    publishedAt: "2026-10-12",
    tags: ["coffee", "flat white", "craft"],
    seoTitle: "The Art of the Perfect Flat White | Cafe PNQ",
    metaDescription: "Demo article on flat white craftsmanship at Cafe PNQ.",
    isFeatured: true,
    status: "published",
  },
  {
    id: "b2",
    slug: "designing-a-calm-cafe-morning",
    title: "Designing a Calm Cafe Morning",
    excerpt:
      "How light, seating, and pacing create a morning ritual that feels unhurried and refined.",
    content: `
## Demo Article

Sample editorial content about cafe ambience and morning rituals. Replace with verified Cafe PNQ stories later.

Soft morning light, quiet music, and thoughtfully spaced seating help guests settle into the day. The best cafe mornings feel intentional without being formal.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80",
    category: "Ambience",
    author: "[Author Placeholder]",
    publishedAt: "2026-09-28",
    tags: ["ambience", "morning", "design"],
    isFeatured: true,
    status: "published",
  },
  {
    id: "b3",
    slug: "seasonal-plates-for-autumn",
    title: "Seasonal Plates for Autumn",
    excerpt:
      "Warm spices, roasted notes, and comfort-led cafe dishes for cooler days.",
    content: `
## Demo Article

This seasonal food article is demo content only. Menu pairings and recipes can be expanded by the cafe team later.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    category: "Food",
    author: "[Author Placeholder]",
    publishedAt: "2026-09-05",
    tags: ["food", "seasonal", "autumn"],
    status: "published",
  },
  {
    id: "b4",
    slug: "hosting-intimate-cafe-gatherings",
    title: "Hosting Intimate Cafe Gatherings",
    excerpt:
      "Ideas for birthdays, quiet celebrations, and small private moments at the cafe.",
    content: `
## Demo Article

Placeholder guidance for private gatherings. Final event policies will be configured in a later backend phase.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    category: "Events",
    author: "[Author Placeholder]",
    publishedAt: "2026-08-18",
    tags: ["events", "celebration"],
    status: "published",
  },
  {
    id: "b5",
    slug: "a-guide-to-our-coffee-flight",
    title: "A Guide to Our Coffee Flight",
    excerpt:
      "How to taste espresso styles side by side and notice sweetness, acidity, and finish.",
    content: `
## Demo Article

Sample tasting notes article for the PNQ tasting flight demo menu item.
    `.trim(),
    coverImage: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1200&q=80",
    category: "Coffee Craft",
    author: "[Author Placeholder]",
    publishedAt: "2026-07-30",
    tags: ["coffee", "tasting"],
    status: "published",
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug && post.status === "published");
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogBySlug(slug);
  if (!current) return blogPosts.filter((p) => p.status === "published").slice(0, limit);
  return blogPosts
    .filter((p) => p.status === "published" && p.slug !== slug && p.category === current.category)
    .concat(blogPosts.filter((p) => p.status === "published" && p.slug !== slug))
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, limit);
}
