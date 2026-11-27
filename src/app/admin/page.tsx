"use client";

import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { BarChart } from "@/components/dashboard/BarChart";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatCard } from "@/components/dashboard/StatCard";
import { dashboardStats, demoActivity } from "@/data/dashboard";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminDashboardPage() {
  const bookingsChart = dashboardStats.bookingsByDate.map((d) => ({
    label: d.date,
    value: d.count,
  }));
  const statusChart = dashboardStats.statusBreakdown.map((s) => ({
    label: s.status,
    value: s.count,
  }));

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Dashboard"
        subtitle="Overview of bookings, customers, and recent admin activity for Cafe PNQ."
      />

      <div className="grid-4">
        <StatCard label="Total bookings" value={dashboardStats.totalBookings} hint="Demo aggregate" />
        <StatCard label="Pending" value={dashboardStats.pendingBookings} hint="Awaiting approval" />
        <StatCard label="Confirmed" value={dashboardStats.confirmedBookings} />
        <StatCard label="Customers" value={dashboardStats.totalCustomers} />
      </div>

      <div className="grid-2">
        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>Bookings by day</h2>
          <BarChart items={bookingsChart} />
        </section>
        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>Status breakdown</h2>
          <BarChart items={statusChart} />
        </section>
      </div>

      <section className={`card-surface ${page.panel}`}>
        <h2 style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>Popular time slots</h2>
        <ul style={{ display: "grid", gap: "0.65rem" }}>
          {dashboardStats.popularSlots.map((slot) => (
            <li key={slot.slot} style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
              <span>{slot.slot}</span>
              <strong>{slot.count} bookings</strong>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 style={{ marginBottom: "0.75rem", fontSize: "1.1rem" }}>Recent activity</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>User</th>
                <th>Module</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {demoActivity.map((log) => (
                <tr key={log.id}>
                  <td>
                    {log.date} {log.time}
                  </td>
                  <td>
                    {log.user}
                    <span className="badge badge--soft" style={{ marginLeft: "0.5rem" }}>
                      {log.role}
                    </span>
                  </td>
                  <td>{log.module}</td>
                  <td>{log.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}