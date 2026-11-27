import type { Metadata } from "next";
import { AdminShell } from "@/components/dashboard/AdminShell";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Cafe PNQ admin dashboard — frontend demo only.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
