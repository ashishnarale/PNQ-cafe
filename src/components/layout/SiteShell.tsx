"use client";

import { usePathname } from "next/navigation";
import { AppProviders, useApp } from "@/context/AppProviders";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

function DemoBanner() {
  const pathname = usePathname();
  const { dictionary } = useApp();
  if (pathname.startsWith("/admin")) return null;
  return <div className="demo-banner">{dictionary.demoNotice}</div>;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <AppProviders>
      <DemoBanner />
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </AppProviders>
  );
}
