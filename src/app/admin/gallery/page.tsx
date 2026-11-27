"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { galleryItems as seedGallery } from "@/data/gallery";
import type { GalleryItem } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(() =>
    [...seedGallery].sort((a, b) => a.order - b.order),
  );

  const sorted = useMemo(() => [...items].sort((a, b) => a.order - b.order), [items]);

  const move = (id: string, dir: -1 | 1) => {
    const list = [...sorted];
    const index = list.findIndex((i) => i.id === id);
    const swap = index + dir;
    if (swap < 0 || swap >= list.length) return;
    const next = [...list];
    [next[index], next[swap]] = [next[swap], next[index]];
    const reordered = next.map((item, idx) => ({ ...item, order: idx + 1 }));
    setItems(reordered);
  };

  const togglePublish = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, isPublished: !i.isPublished } : i)));
  };

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Gallery" subtitle="Publish media and adjust display order." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Published</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item, idx) => (
              <tr key={item.id}>
                <td>{item.order}</td>
                <td>{item.title}</td>
                <td>{item.category.replace(/_/g, " ")}</td>
                <td>{item.type}</td>
                <td>
                  <Button size="sm" variant={item.isPublished ? "secondary" : "ghost"} onClick={() => togglePublish(item.id)}>
                    {item.isPublished ? "Published" : "Draft"}
                  </Button>
                </td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" disabled={idx === 0} onClick={() => move(item.id, -1)}>
                      Up
                    </Button>
                    <Button size="sm" variant="ghost" disabled={idx === sorted.length - 1} onClick={() => move(item.id, 1)}>
                      Down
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
    </div>
  );
}