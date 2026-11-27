import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Journal",
  description: "Cafe PNQ journal — demo articles on coffee craft, ambience, food, and gatherings.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
