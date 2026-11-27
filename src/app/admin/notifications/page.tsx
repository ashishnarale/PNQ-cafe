"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { demoNotifications } from "@/data/dashboard";
import type { NotificationItem } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminNotificationsPage() {
  const [items, setItems] = useState<NotificationItem[]>(() => [...demoNotifications]);
  const [whatsapp, setWhatsapp] = useState(true);
  const [email, setEmail] = useState(true);

  const markRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Notifications"
        subtitle="Inbox and channel preferences (no messages are sent in demo mode)."
        action={
          <Button size="sm" variant="ghost" onClick={markAllRead}>
            Mark all read
          </Button>
        }
      />

      <SplitLayout>
        <section>
          <NotificationList>
            {items.map((item) => (
              <article key={item.id} className={`card-surface ${page.panel}`} style={{ opacity: item.isRead ? 0.75 : 1 }}>
                <NotificationRow>
                  <div>
                    <h3 style={{ fontSize: "1rem", marginBottom: "0.35rem" }}>{item.title}</h3>
                    <p style={{ fontSize: "0.9rem" }}>{item.message}</p>
                    <small style={{ color: "var(--color-muted)" }}>{item.createdAt.replace("T", " ")}</small>
                  </div>
                  {!item.isRead ? (
                    <Button size="sm" onClick={() => markRead(item.id)}>
                      Mark read
                    </Button>
                  ) : (
                    <span className="badge badge--success">Read</span>
                  )}
                </NotificationRow>
              </article>
            ))}
          </NotificationList>
        </section>

        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "1rem" }}>Delivery settings</h2>
          <div className="form-grid">
            <label className={page.actionsCell}>
              <input type="checkbox" checked={whatsapp} onChange={(e) => setWhatsapp(e.target.checked)} />
              WhatsApp alerts (demo)
            </label>
            <label className={page.actionsCell}>
              <input type="checkbox" checked={email} onChange={(e) => setEmail(e.target.checked)} />
              Email alerts (demo)
            </label>
            <p style={{ fontSize: "0.86rem" }}>Toggles are stored only in this browser session for the prototype.</p>
          </div>
        </section>
      </SplitLayout>
    </div>
  );
}

function SplitLayout({ children }: { children: React.ReactNode }) {
  return <div className={page.split}>{children}</div>;
}

function NotificationList({ children }: { children: React.ReactNode }) {
  return <div className="form-grid">{children}</div>;
}

function NotificationRow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "flex-start" }}>
      {children}
    </div>
  );
}