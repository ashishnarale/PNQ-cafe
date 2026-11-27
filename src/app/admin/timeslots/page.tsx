"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { timeSlots as initialSlots } from "@/data/bookings";
import type { TimeSlot } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminTimeslotsPage() {
  const [slots, setSlots] = useState<TimeSlot[]>(() => [...initialSlots]);
  const [editing, setEditing] = useState<TimeSlot | null>(null);

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Time slots" subtitle="Enable slots and tune capacity, duration, and cleaning buffer." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Slot</th>
              <th>Capacity</th>
              <th>Duration</th>
              <th>Buffer</th>
              <th>Enabled</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot.id}>
                <td>{slot.label}</td>
                <td>{slot.maxCapacity}</td>
                <td>{slot.durationMinutes} min</td>
                <td>{slot.cleaningBufferMinutes} min</td>
                <td>
                  <label className={page.actionsCell}>
                    <input
                      type="checkbox"
                      checked={slot.isEnabled}
                      onChange={(e) =>
                        setSlots((prev) =>
                          prev.map((s) => (s.id === slot.id ? { ...s, isEnabled: e.target.checked } : s)),
                        )
                      }
                    />
                    {slot.isEnabled ? "Yes" : "No"}
                  </label>
                </td>
                <td>
                  <Button size="sm" variant="ghost" onClick={() => setEditing({ ...slot })}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} title="Edit time slot" onClose={() => setEditing(null)}>
        {editing ? (
          <FormStack>
            <FormStack>
              <NumberField
                label="Max capacity"
                value={editing.maxCapacity}
                onChange={(v) => setEditing({ ...editing, maxCapacity: Number(v) })}
              />
              <NumberField
                label="Duration (minutes)"
                value={editing.durationMinutes}
                onChange={(v) => setEditing({ ...editing, durationMinutes: Number(v) })}
              />
              <NumberField
                label="Cleaning buffer (minutes)"
                value={editing.cleaningBufferMinutes}
                onChange={(v) => setEditing({ ...editing, cleaningBufferMinutes: Number(v) })}
              />
            </FormStack>
            <Button
              onClick={() => {
                setSlots((prev) => prev.map((s) => (s.id === editing.id ? editing : s)));
                setEditing(null);
              }}
            >
              Save changes (demo)
            </Button>
          </FormStack>
        ) : null}
      </Modal>
    </div>
  );
}

function FormStack({ children }: { children: React.ReactNode }) {
  return <div className="form-grid">{children}</div>;
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: string) => void;
}) {
  const id = label.toLowerCase().replace(/\s/g, "-");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}