import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Cafe PNQ — a premium luxury cafe experience crafted around exceptional coffee, thoughtful food, and calm ambience.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
