import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Cafe PNQ demo menu — coffee, beverages, breakfast, mains, desserts, and special items.",
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
