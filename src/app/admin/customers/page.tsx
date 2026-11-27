"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { demoCustomers } from "@/data/dashboard";
import { demoBookings } from "@/data/bookings";
import type { Customer } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminCustomersPage() {
  const [selected, setSelected] = useState<Customer | null>(null);

  const history = useMemo(() => {
    if (!selected) return [];
    return demoBookings.filter((b) => b.customerId === selected.id);
  }, [selected]);

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Customers" subtitle="Loyalty membership and booking history (demo data)." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Membership</th>
              <th>Points</th>
              <th>Bookings</th>
              <th>Joined</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {demoCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>
                  {customer.mobile}
                  <br />
                  <small>{customer.email ?? "—"}</small>
                </td>
                <td>
                  <span className="badge badge--gold">{customer.membership}</span>
                </td>
                <td>{customer.loyaltyPoints}</td>
                <td>{customer.totalBookings}</td>
                <td>{customer.joinedAt}</td>
                <td>
                  <Button size="sm" variant="ghost" onClick={() => setSelected(customer)}>
                    Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!selected} title="Customer profile" onClose={() => setSelected(null)} wide>
        {selected ? (
          <div className="form-grid">
            <p>
              <strong>Name:</strong> {selected.name}
            </p>
            <p>
              <strong>Mobile:</strong> {selected.mobile}
            </p>
            <p>
              <strong>Membership:</strong> {selected.membership} · {selected.loyaltyPoints} points
            </p>
            <h3 style={{ fontSize: "1rem" }}>Booking history</h3>
            {history.length === 0 ? (
              <p className="empty-state">No linked demo bookings.</p>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Date</th>
                      <th>Slot</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((b) => (
                      <tr key={b.id}>
                        <td>{b.reference}</td>
                        <td>{b.date}</td>
                        <td>{b.timeSlot}</td>
                        <td>
                          <StatusBadge status={b.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}