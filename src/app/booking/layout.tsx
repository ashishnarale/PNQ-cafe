import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Table",
  description:
    "Reserve a table at Cafe PNQ. Demo booking requests require admin approval and are not saved to a live server.",
};

export default function BookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
