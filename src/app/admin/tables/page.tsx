"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { demoTables } from "@/data/dashboard";
import type { CafeTable, TableStatus } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

const emptyTable = (): CafeTable => ({
  id: `t-${Date.now()}`,
  number: "T9",
  capacity: 2,
  status: "available",
  location: "Main Hall",
  notes: "",
});

export default function AdminTablesPage() {
  const [tables, setTables] = useState<CafeTable[]>(() => [...demoTables]);
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<CafeTable>(emptyTable());
  const [isEdit, setIsEdit] = useState(false);

  const openAdd = () => {
    setDraft(emptyTable());
    setIsEdit(false);
    setModalOpen(true);
  };

  const openEdit = (table: CafeTable) => {
    setDraft({ ...table });
    setIsEdit(true);
    setModalOpen(true);
  };

  const save = () => {
    setTables((prev) => {
      if (isEdit) return prev.map((t) => (t.id === draft.id ? draft : t));
      return [...prev, draft];
    });
    setModalOpen(false);
  };

  const disableTable = (id: string) => {
    setTables((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: "disabled" as TableStatus } : t)),
    );
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Tables"
        subtitle="Manage seating capacity, locations, and availability."
        action={
          <Button onClick={openAdd} size="sm">
            Add table
          </Button>
        }
      />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Number</th>
              <th>Capacity</th>
              <th>Location</th>
              <th>Status</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tables.map((table) => (
              <tr key={table.id}>
                <td>{table.number}</td>
                <td>{table.capacity}</td>
                <td>{table.location}</td>
                <td>
                  <StatusBadge status={table.status} />
                </td>
                <td>{table.notes ?? "—"}</td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" onClick={() => openEdit(table)}>
                      Edit
                    </Button>
                    {table.status !== "disabled" ? (
                      <Button size="sm" variant="danger" onClick={() => disableTable(table.id)}>
                        Disable
                      </Button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={modalOpen} title={isEdit ? "Edit table" : "Add table"} onClose={() => setModalOpen(false)}>
        <TableForm draft={draft} setDraft={setDraft} onSave={save} />
      </Modal>
    </div>
  );
}

function TableForm({
  draft,
  setDraft,
  onSave,
}: {
  draft: CafeTable;
  setDraft: (t: CafeTable) => void;
  onSave: () => void;
}) {
  return (
    <form
      className="form-grid"
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSave();
      }}
    >
      <div className="form-grid">
        <div className="field">
          <label htmlFor="table-number">Number</label>
          <input
            id="table-number"
            value={draft.number}
            onChange={(e) => setDraft({ ...draft, number: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="table-capacity">Capacity</label>
          <input
            id="table-capacity"
            type="number"
            min={1}
            value={draft.capacity}
            onChange={(e) => setDraft({ ...draft, capacity: Number(e.target.value) })}
          />
        </div>
        <div className="field">
          <label htmlFor="table-location">Location</label>
          <input
            id="table-location"
            value={draft.location}
            onChange={(e) => setDraft({ ...draft, location: e.target.value })}
          />
        </div>
        <div className="field">
          <label htmlFor="table-status">Status</label>
          <select
            id="table-status"
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value as TableStatus })}
          >
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
            <option value="reserved">Reserved</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="table-notes">Notes</label>
          <textarea
            id="table-notes"
            value={draft.notes ?? ""}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          />
        </div>
      </div>
      <Button type="submit">Save (demo)</Button>
    </form>
  );
}