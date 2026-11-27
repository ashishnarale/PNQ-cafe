"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { BarChart } from "@/components/dashboard/BarChart";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatCard } from "@/components/dashboard/StatCard";
import { dashboardStats } from "@/data/dashboard";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminAnalyticsPage() {
  const [message, setMessage] = useState<string | null>(null);

  const bookingsChart = dashboardStats.bookingsByDate.map((d) => ({
    label: d.date,
    value: d.count,
  }));
  const statusChart = dashboardStats.statusBreakdown.map((s) => ({
    label: s.status,
    value: s.count,
  }));

  const demoExport = (format: "CSV" | "PDF") => {
    setMessage(`Demo export — ${format} file not generated`);
    window.setTimeout(() => setMessage(null), 3500);
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Analytics"
        subtitle="Booking trends and operational KPIs."
        action={
          <HeaderActions>
            <Button size="sm" variant="ghost" onClick={() => demoExport("CSV")}>
              Export CSV
            </Button>
            <Button size="sm" variant="secondary" onClick={() => demoExport("PDF")}>
              Export PDF
            </Button>
          </HeaderActions>
        }
      />

      {message ? <p className={page.toast}>{message}</p> : null}

      <StatsGrid>
        <StatCard label="No-shows" value={dashboardStats.noShows} />
        <StatCard label="Rejected" value={dashboardStats.rejectedBookings} />
        <StatCard label="Confirmed" value={dashboardStats.confirmedBookings} />
        <StatCard label="Customers" value={dashboardStats.totalCustomers} />
      </StatsGrid>

      <SplitLayout>
        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "1rem" }}>Weekly volume</h2>
          <BarChart items={bookingsChart} />
        </section>
        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "1rem" }}>Status mix</h2>
          <BarChart items={statusChart} />
        </section>
      </SplitLayout>
    </div>
  );
}

function HeaderActions({ children }: { children: React.ReactNode }) {
  return <div className={page.actions}>{children}</div>;
}

function StatsGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid-4">{children}</div>;
}

function SplitLayout({ children }: { children: React.ReactNode }) {
  return <div className={page.split}>{children}</div>;
}