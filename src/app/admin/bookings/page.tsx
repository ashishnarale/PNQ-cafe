"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { demoBookings } from "@/data/bookings";
import { demoTables } from "@/data/dashboard";
import type { Booking, BookingStatus } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

type ModalMode = "view" | "assign" | "cancel" | null;

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(() => [...demoBookings]);
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [assignTableId, setAssignTableId] = useState("");

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        b.reference.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.mobile.includes(q)
      );
    });
  }, [bookings, search, statusFilter]);

  const active = bookings.find((b) => b.id === activeId) ?? null;

  const openModal = (id: string, mode: ModalMode) => {
    setActiveId(id);
    setModalMode(mode);
    const booking = bookings.find((b) => b.id === id);
    setAssignTableId(booking?.tableId ?? demoTables.find((t) => t.status === "available")?.id ?? "");
  };

  const closeModal = () => {
    setModalMode(null);
    setActiveId(null);
  };

  const patchStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Bookings"
        subtitle="Review, approve, assign tables, and handle cancellation requests."
      />

      <div className={`card-surface ${page.panel} ${page.toolbar}`}>
        <div className="field">
          <label htmlFor="booking-search">Search</label>
          <input
            id="booking-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Reference, name, or mobile"
          />
        </div>
        <div className="field">
          <label htmlFor="booking-status">Status</label>
          <select
            id="booking-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as BookingStatus | "all")}
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="rejected">Rejected</option>
            <option value="cancellation_requested">Cancellation requested</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
            <option value="no_show">No show</option>
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Reference</th>
              <th>Guest</th>
              <th>Date / Slot</th>
              <th>Guests</th>
              <th>Table</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.reference}</td>
                <td>
                  {booking.customerName}
                  <br />
                  <small>{booking.mobile}</small>
                </td>
                <td>
                  {booking.date}
                  <br />
                  <small>{booking.timeSlot}</small>
                </td>
                <td>{booking.guests}</td>
                <td>{booking.tableNumber ?? "—"}</td>
                <td>
                  <StatusBadge status={booking.status} />
                </td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" onClick={() => openModal(booking.id, "view")}>
                      View
                    </Button>
                    {booking.status === "pending" ? (
                      <>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => patchStatus(booking.id, "confirmed")}
                        >
                          Approve
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => patchStatus(booking.id, "rejected")}>
                          Reject
                        </Button>
                      </>
                    ) : null}
                    <Button size="sm" variant="ghost" onClick={() => openModal(booking.id, "assign")}>
                      Assign table
                    </Button>
                    {booking.status === "cancellation_requested" ? (
                      <Button size="sm" variant="gold" onClick={() => openModal(booking.id, "cancel")}>
                        Review cancellation
                      </Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={modalMode !== null && !!active}
        title={
          modalMode === "view"
            ? "Booking details"
            : modalMode === "assign"
              ? "Assign table"
              : "Cancellation request"
        }
        onClose={closeModal}
        wide={modalMode === "view"}
      >
        {active && modalMode === "view" ? (
          <FormStack>
            <p>
              <strong>Reference:</strong> {active.reference}
            </p>
            <p>
              <strong>Guest:</strong> {active.customerName} ({active.mobile})
            </p>
            <p>
              <strong>Email:</strong> {active.email ?? "—"}
            </p>
            <p>
              <strong>When:</strong> {active.date} · {active.timeSlot}
            </p>
            <p>
              <strong>Guests:</strong> {active.guests}
            </p>
            <p>
              <strong>Status:</strong> <StatusBadge status={active.status} />
            </p>
            <p>
              <strong>Special request:</strong> {active.specialRequest ?? "None"}
            </p>
          </FormStack>
        ) : null}

        {active && modalMode === "assign" ? (
          <FormStack>
            <div className="field">
              <label htmlFor="assign-table">Table</label>
              <select
                id="assign-table"
                value={assignTableId}
                onChange={(e) => setAssignTableId(e.target.value)}
              >
                {demoTables
                  .filter((t) => t.status !== "disabled")
                  .map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.number} · {t.capacity} seats · {t.location}
                    </option>
                  ))}
              </select>
            </div>
            <Button
              onClick={() => {
                const table = demoTables.find((t) => t.id === assignTableId);
                setBookings((prev) =>
                  prev.map((b) =>
                    b.id === active.id
                      ? {
                          ...b,
                          tableId: table?.id,
                          tableNumber: table?.number,
                          status: b.status === "pending" ? "confirmed" : b.status,
                        }
                      : b,
                  ),
                );
                closeModal();
              }}
            >
              Save assignment (demo)
            </Button>
          </FormStack>
        ) : null}

        {active && modalMode === "cancel" ? (
          <FormStack>
            <p>Guest requested cancellation for {active.reference}.</p>
            <ButtonRow>
              <Button
                variant="danger"
                onClick={() => {
                  patchStatus(active.id, "cancelled");
                  closeModal();
                }}
              >
                Approve cancellation
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  patchStatus(active.id, "confirmed");
                  closeModal();
                }}
              >
                Keep booking
              </Button>
            </ButtonRow>
          </FormStack>
        ) : null}
      </Modal>
    </div>
  );
}

function FormStack({ children }: { children: React.ReactNode }) {
  return <div className="form-grid">{children}</div>;
}

function ButtonRow({ children }: { children: React.ReactNode }) {
  return <div className={page.actions}>{children}</div>;
}