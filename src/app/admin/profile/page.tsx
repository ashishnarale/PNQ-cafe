"use client";

import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { useApp } from "@/context/AppProviders";
import { demoStaff } from "@/data/dashboard";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminProfilePage() {
  const { role } = useApp();
  const user = demoStaff.find((s) => s.role === role) ?? demoStaff[0];

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Profile" subtitle="Your admin identity in the demo dashboard." />

      <section className={`card-surface ${page.panel} form-grid`} style={{ maxWidth: "560px" }}>
        <div className="field">
          <label htmlFor="profile-name">Full name</label>
          <input id="profile-name" defaultValue={user.name} />
        </div>
        <div className="field">
          <label htmlFor="profile-email">Email</label>
          <input id="profile-email" type="email" defaultValue={user.email} />
        </div>
        <div className="field">
          <label htmlFor="profile-role">Role</label>
          <input id="profile-role" value={user.role} disabled readOnly />
        </div>
        <Button variant="secondary">Save profile (demo)</Button>

        <hr style={{ border: "none", borderTop: "1px solid var(--color-border)", margin: "0.5rem 0" }} />

        <h2 style={{ fontSize: "1rem" }}>Change password</h2>
        <p style={{ fontSize: "0.88rem" }}>Password changes are disabled in this frontend prototype.</p>
        <div className="field">
          <label htmlFor="profile-pass">New password</label>
          <input id="profile-pass" type="password" disabled placeholder="Not available in demo" />
        </div>
        <Button disabled variant="ghost">
          Update password
        </Button>
      </section>
    </div>
  );
}