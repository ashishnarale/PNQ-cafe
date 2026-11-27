import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Account",
  description: "Cafe PNQ demo customer account — bookings, loyalty, and reviews.",
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
