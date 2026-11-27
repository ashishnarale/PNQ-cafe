"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { menuItems as seedMenu } from "@/data/menu";
import type { MenuCategory, MenuItem } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

const categories: MenuCategory[] = [
  "coffee",
  "hot_beverages",
  "cold_beverages",
  "breakfast",
  "snacks",
  "main_course",
  "desserts",
  "special_items",
];

function blankItem(): MenuItem {
  return {
    id: `m-${Date.now()}`,
    name: "New item",
    description: "Demo description",
    priceInr: 199,
    category: "coffee",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80",
    isAvailable: true,
  };
}

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>(() => [...seedMenu]);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setEditing(blankItem());
    setIsNew(true);
  };

  const toggleFlag = (id: string, key: "isAvailable" | "isBestseller" | "isRecommended") => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, [key]: !item[key] } : item)));
  };

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  const save = () => {
    if (!editing) return;
    setItems((prev) => {
      if (isNew) return [...prev, editing];
      return prev.map((i) => (i.id === editing.id ? editing : i));
    });
    setEditing(null);
    setIsNew(false);
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Menu"
        subtitle="Update dishes, pricing, and featured flags."
        action={<Button size="sm" onClick={openNew}>Add item</Button>}
      />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price (INR)</th>
              <th>Flags</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category.replace(/_/g, " ")}</td>
                <td>₹{item.priceInr}</td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant={item.isAvailable ? "secondary" : "ghost"} onClick={() => toggleFlag(item.id, "isAvailable")}>
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </Button>
                    <Button size="sm" variant={item.isBestseller ? "gold" : "ghost"} onClick={() => toggleFlag(item.id, "isBestseller")}>
                      Bestseller
                    </Button>
                    <Button size="sm" variant={item.isRecommended ? "gold" : "ghost"} onClick={() => toggleFlag(item.id, "isRecommended")}>
                      Recommended
                    </Button>
                  </div>
                </td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" onClick={() => { setEditing({ ...item }); setIsNew(false); }}>
                      Edit
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => remove(item.id)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} title={isNew ? "Add menu item" : "Edit menu item"} onClose={() => setEditing(null)} wide>
        {editing ? (
          <form
            className="form-grid"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <div className="form-row">
              <TextField label="Name" value={editing.name} onChange={(v: string) => setEditing({ ...editing, name: v })} />
              <div className="field">
                <label htmlFor="menu-cat">Category</label>
                <select
                  id="menu-cat"
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value as MenuCategory })}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c.replace(/_/g, " ")}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <TextField label="Description" value={editing.description} onChange={(v: string) => setEditing({ ...editing, description: v })} textarea />
            <TextField label="Price INR" value={String(editing.priceInr)} onChange={(v: string) => setEditing({ ...editing, priceInr: Number(v) })} type="number" />
            <Button type="submit">Save (demo)</Button>
          </form>
        ) : null}
      </Modal>
    </div>
  );
}

function TextField({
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