"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { demoReviews } from "@/data/dashboard";
import type { Review } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(() => [...demoReviews]);

  const toggle = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isPublished: !r.isPublished } : r)),
    );
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Reviews" subtitle="Moderate guest feedback before it appears on the public site." />

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Guest</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
              <th>Published</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id}>
                <td>{review.customerName}</td>
                <td>{review.rating} / 5</td>
                <td>{review.comment}</td>
                <td>{review.date}</td>
                <td>{review.isPublished ? "Yes" : "No"}</td>
                <td>
                  <Button size="sm" variant={review.isPublished ? "ghost" : "secondary"} onClick={() => toggle(review.id)}>
                    {review.isPublished ? "Unpublish" : "Publish"}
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