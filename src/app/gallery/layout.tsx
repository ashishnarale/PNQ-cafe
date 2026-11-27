import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse Cafe PNQ gallery — interiors, coffee, food, events, and guest moments.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
