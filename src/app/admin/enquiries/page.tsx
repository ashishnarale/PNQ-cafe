"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { StatusBadge } from "@/components/dashboard/StatusBadge";
import { demoEnquiries } from "@/data/dashboard";
import type { Enquiry } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() => [...demoEnquiries]);

  const setStatus = (id: string, status: Enquiry["status"]) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Enquiries" subtitle="Contact form submissions and event requests." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Message</th>
              <th>Created</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {enquiries.map((enquiry) => (
              <tr key={enquiry.id}>
                <td>
                  {enquiry.name}
                  <br />
                  <small>{enquiry.email}</small>
                </td>
                <td>{enquiry.category.replace(/_/g, " ")}</td>
                <td>{enquiry.message}</td>
                <td>{enquiry.createdAt.replace("T", " ")}</td>
                <td>
                  <StatusBadge status={enquiry.status} />
                </td>
                <td>
                  <div className={page.actionsCell}>
                    <Button size="sm" variant="ghost" onClick={() => setStatus(enquiry.id, "new")}>
                      New
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => setStatus(enquiry.id, "in_progress")}>
                      In progress
                    </Button>
                    <Button size="sm" variant="gold" onClick={() => setStatus(enquiry.id, "resolved")}>
                      Resolved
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