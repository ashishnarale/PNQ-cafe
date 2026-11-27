import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offers & Rewards",
  description: "Demo offers and loyalty rewards at Cafe PNQ.",
};

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
