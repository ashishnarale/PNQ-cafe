"use client";

import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { demoPayments } from "@/data/dashboard";

export default function AdminPaymentsPage() {
  return (
    <div className="form-grid">
      <DemoNotice />
      <AdminPageHeader title="Payments" subtitle="Recorded payment attempts and statuses (demo only)." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Booking</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {demoPayments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.bookingId}</td>
                <td>{payment.customerName}</td>
                <td>{payment.amount === 0 ? "—" : `₹${payment.amount}`}</td>
                <td>{payment.method}</td>
                <td>
                  <StatusBadge status={payment.status} />
                </td>
                <td>{payment.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}