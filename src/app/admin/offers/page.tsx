"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { demoOffers } from "@/data/dashboard";
import type { Offer, OfferDiscountType } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

function newOffer(): Offer {
  return {
    id: `o-${Date.now()}`,
    title: "New offer",
    description: "Demo offer description",
    discountType: "percentage",
    discountValue: 10,
    startDate: "2026-11-01",
    endDate: "2026-12-31",
    isActive: true,
    code: "DEMO10",
  };
}

export default function AdminOffersPage() {
  const [offers, setOffers] = useState<Offer[]>(() => [...demoOffers]);
  const [editing, setEditing] = useState<Offer | null>(null);
  const [creating, setCreating] = useState(false);

  const remove = (id: string) => setOffers((prev) => prev.filter((o) => o.id !== id));

  const save = () => {
    if (!editing) return;
    setOffers((prev) => {
      if (creating) return [...prev, editing];
      return prev.map((o) => (o.id === editing.id ? editing : o));
    });
    setEditing(null);
    setCreating(false);
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Offers"
        subtitle="Promotional codes and seasonal discounts."
        action={
          <Button
            size="sm"
            onClick={() => {
              setEditing(newOffer());
              setCreating(true);
            }}
          >
            Add offer
          </Button>
        }
      />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Code</th>
              <th>Discount</th>
              <th>Dates</th>
              <th>Active</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {offers.map((offer) => (
              <tr key={offer.id}>
                <td>{offer.title}</td>
                <td>{offer.code ?? "—"}</td>
                <td>
                  {offer.discountType === "percentage"
                    ? `${offer.discountValue}%`
                    : `₹${offer.discountValue}`}
                </td>
                <td>
                  {offer.startDate} → {offer.endDate}
                </td>
                <td>
                  <Button
                    size="sm"
                    variant={offer.isActive ? "secondary" : "ghost"}
                    onClick={() =>
                      setOffers((prev) =>
                        prev.map((o) => (o.id === offer.id ? { ...o, isActive: !o.isActive } : o)),
                      )
                    }
                  >
                    {offer.isActive ? "Active" : "Inactive"}
                  </Button>
                </td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" onClick={() => { setEditing({ ...offer }); setCreating(false); }}>
                      Edit
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => remove(offer.id)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} title={creating ? "Add offer" : "Edit offer"} onClose={() => setEditing(null)} wide>
        {editing ? (
          <OfferForm offer={editing} onChange={setEditing} onSave={save} />
        ) : null}
      </Modal>
    </div>
  );
}

function OfferForm({
  offer,
  onChange,
  onSave,
}: {
  offer: Offer;
  onChange: (o: Offer) => void;
  onSave: () => void;
}) {
  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
    >
      <Field label="Title" value={offer.title} onChange={(v) => onChange({ ...offer, title: v })} />
      <Field label="Description" value={offer.description} onChange={(v) => onChange({ ...offer, description: v })} textarea />
      <FormRow>
        <Field label="Code" value={offer.code ?? ""} onChange={(v) => onChange({ ...offer, code: v })} />
        <div className="field">
          <label htmlFor="offer-type">Discount type</label>
          <select
            id="offer-type"
            value={offer.discountType}
            onChange={(e) => onChange({ ...offer, discountType: e.target.value as OfferDiscountType })}
          >
            <option value="percentage">Percentage</option>
            <option value="fixed">Fixed (INR)</option>
          </select>
        </div>
      </FormRow>
      <Field
        label="Discount value"
        type="number"
        value={String(offer.discountValue)}
        onChange={(v) => onChange({ ...offer, discountValue: Number(v) })}
      />
      <FormRow>
        <Field label="Start date" value={offer.startDate} onChange={(v) => onChange({ ...offer, startDate: v })} />
        <Field label="End date" value={offer.endDate} onChange={(v) => onChange({ ...offer, endDate: v })} />
      </FormRow>
      <Button type="submit">Save (demo)</Button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/\s/g, "-");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

function FormRow({ children }: { children: React.ReactNode }) {
  return <div className="form-row">{children}</div>;
}