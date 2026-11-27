"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { blogPosts as seedPosts } from "@/data/blogs";
import type { BlogPost } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>(() => [...seedPosts]);
  const [editing, setEditing] = useState<BlogPost | null>(null);

  const toggleStatus = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === "published" ? "draft" : "published" } : p,
      ),
    );
  };

  const save = () => {
    if (!editing) return;
    setPosts((prev) => prev.map((p) => (p.id === editing.id ? editing : p)));
    setEditing(null);
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Blog" subtitle="Editorial posts for the Cafe PNQ journal." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Published</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>{post.category}</td>
                <td>{post.author}</td>
                <td>{post.publishedAt}</td>
                <td>
                  <StatusBadge status={post.status} />
                </td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" onClick={() => toggleStatus(post.id)}>
                      {post.status === "published" ? "Unpublish" : "Publish"}
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => setEditing({ ...post })}>
                      Edit
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!editing} title="Edit article" onClose={() => setEditing(null)} wide>
        {editing ? (
          <form
            className="form-grid"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <Field label="Title" value={editing.title} onChange={(v) => setEditing({ ...editing, title: v })} />
            <Field label="Excerpt" value={editing.excerpt} onChange={(v) => setEditing({ ...editing, excerpt: v })} textarea />
            <Field label="SEO title" value={editing.seoTitle ?? ""} onChange={(v) => setEditing({ ...editing, seoTitle: v })} />
            <Field
              label="Meta description"
              value={editing.metaDescription ?? ""}
              onChange={(v) => setEditing({ ...editing, metaDescription: v })}
              textarea
            />
            <Field label="Category" value={editing.category} onChange={(v) => setEditing({ ...editing, category: v })} />
            <Field label="Author" value={editing.author} onChange={(v) => setEditing({ ...editing, author: v })} />
            <Button type="submit">Save (demo)</Button>
          </form>
        ) : null}
      </Modal>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  const id = label.toLowerCase().replace(/\s/g, "-");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}