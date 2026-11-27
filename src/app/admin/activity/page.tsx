"use client";

import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { demoActivity } from "@/data/dashboard";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminActivityPage() {
  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Activity log" subtitle="Audit trail of demo admin actions." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>User</th>
              <th>Role</th>
              <th>Module</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {demoActivity.map((log) => (
              <tr key={log.id}>
                <td>
                  {log.date} {log.time}
                </td>
                <td>{log.user}</td>
                <td>{log.role}</td>
                <td>{log.module}</td>
                <td>{log.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}