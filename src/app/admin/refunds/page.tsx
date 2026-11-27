"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { demoRefunds } from "@/data/dashboard";
import type { Refund, RefundStatus } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminRefundsPage() {
  const [refunds, setRefunds] = useState<Refund[]>(() => [...demoRefunds]);

  const update = (id: string, status: RefundStatus) => {
    setRefunds((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Refunds" subtitle="Approve or reject refund requests (local demo state)." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Booking</th>
              <th>Amount</th>
              <th>Reason</th>
              <th>Requested</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {refunds.map((refund) => (
              <tr key={refund.id}>
                <td>{refund.customerName}</td>
                <td>{refund.bookingId}</td>
                <td>₹{refund.amount}</td>
                <td>{refund.reason}</td>
                <td>{refund.requestedAt}</td>
                <td>
                  <StatusBadge status={refund.status} />
                </td>
                <td>
                  {refund.status === "requested" ? (
                    <div className={page.actionsCell}>
                      <Button size="sm" variant="secondary" onClick={() => update(refund.id, "approved")}>
                        Approve
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => update(refund.id, "rejected")}>
                        Reject
                      </Button>
                    </div>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}