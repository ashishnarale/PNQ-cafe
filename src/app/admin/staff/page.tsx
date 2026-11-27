"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AccessDenied } from "@/components/dashboard/AccessDenied";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { useApp } from "@/context/AppProviders";
import { demoStaff } from "@/data/dashboard";
import type { AdminUser } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminStaffPage() {
  const { role } = useApp();
  const [staff, setStaff] = useState<AdminUser[]>(() => [...demoStaff]);

  if (role !== "owner") {
    return <AccessDenied />;
  }

  const toggleActive = (id: string) => {
    setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, isActive: !s.isActive } : s)));
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Staff" subtitle="Activate or deactivate admin users (demo)." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>
                  <span className="badge badge--soft">{member.role}</span>
                </td>
                <td>{member.isActive ? "Yes" : "No"}</td>
                <td>
                  <Button size="sm" variant={member.isActive ? "danger" : "secondary"} onClick={() => toggleActive(member.id)}>
                    {member.isActive ? "Deactivate" : "Activate"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}