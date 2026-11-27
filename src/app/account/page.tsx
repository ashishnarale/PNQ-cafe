"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/context/AppProviders";
import { demoBookings } from "@/data/bookings";
import { demoCustomerAccount, demoReviews, loyaltyRewards } from "@/data/dashboard";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import type { Booking } from "@/types";
import styles from "./account.module.css";

function statusLabel(status: Booking["status"]) {
  return status.replaceAll("_", " ");
}

export default function AccountPage() {
  const { dictionary } = useApp();
  const t = dictionary.account;
  const customer = demoCustomerAccount;
  const [selected, setSelected] = useState<Booking | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const myBookings = useMemo(
    () => demoBookings.filter((b) => b.customerId === customer.id || b.mobile === customer.mobile),
    [customer.id, customer.mobile],
  );

  const upcoming = myBookings.filter((b) =>
    ["pending", "confirmed", "cancellation_requested"].includes(b.status),
  );
  const previous = myBookings.filter((b) =>
    ["completed", "cancelled", "rejected", "no_show"].includes(b.status),
  );

  const myReviews = demoReviews.filter((r) => r.customerName === customer.name);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{t.title}</h1>
            <p>{t.demoNote}</p>
            <p className={styles.otp}>{t.otpNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`container ${styles.layout}`}>
          <Reveal className={styles.profile}>
            <h2>{t.profile}</h2>
            <ul>
              <li>
                <span>Name</span>
                <strong>{customer.name}</strong>
              </li>
              <li>
                <span>Mobile</span>
                <strong>{customer.mobile}</strong>
              </li>
              <li>
                <span>Email</span>
                <strong>{customer.email ?? "—"}</strong>
              </li>
              <li>
                <span>{t.membership}</span>
                <strong>{dictionary.offers.levels[customer.membership]}</strong>
              </li>
              <li>
                <span>{t.loyalty}</span>
                <strong>{customer.loyaltyPoints} pts</strong>
              </li>
            </ul>
          </Reveal>

          <div className={styles.main}>
            <Reveal className={styles.panel}>
              <h2>{t.upcoming}</h2>
              {upcoming.length === 0 ? (
                <p className="empty-state">No upcoming demo bookings.</p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Reference</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Guests</th>
                        <th>Status</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {upcoming.map((booking) => (
                        <tr key={booking.id}>
                          <td>{booking.reference}</td>
                          <td>{booking.date}</td>
                          <td>{booking.timeSlot}</td>
                          <td>{booking.guests}</td>
                          <td>
                            <span className="badge badge--warning">{statusLabel(booking.status)}</span>
                          </td>
                          <td>
                            <Button size="sm" variant="ghost" onClick={() => setSelected(booking)}>
                              {t.details}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Reveal>

            <Reveal className={styles.panel}>
              <h2>{t.previous}</h2>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {previous.map((booking) => (
                      <tr key={booking.id}>
                        <td>{booking.reference}</td>
                        <td>{booking.date}</td>
                        <td>{statusLabel(booking.status)}</td>
                        <td>
                          <Button size="sm" variant="ghost" onClick={() => setSelected(booking)}>
                            {t.details}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>

            <div className={styles.split}>
              <Reveal className={styles.panel}>
                <h2>{t.reviews}</h2>
                {myReviews.map((review) => (
                  <div key={review.id} className={styles.review}>
                    <strong>{"★".repeat(review.rating)}</strong>
                    <p>{review.comment}</p>
                  </div>
                ))}
              </Reveal>
              <Reveal className={styles.panel}>
                <h2>{t.loyalty}</h2>
                <p className={styles.points}>{customer.loyaltyPoints} points</p>
                <ul className={styles.rewards}>
                  {loyaltyRewards.map((reward) => (
                    <li key={reward.id}>
                      <span>{reward.title}</span>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          setNotice(`Demo redeem for “${reward.title}” — not saved to a server.`)
                        }
                      >
                        {dictionary.offers.redeem}
                      </Button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            {notice ? <p className={styles.notice}>{notice}</p> : null}
          </div>
        </div>
      </section>

      <Modal open={!!selected} title={t.details} onClose={() => setSelected(null)}>
        {selected ? (
          <div className={styles.detail}>
            <p>
              <strong>Reference:</strong> {selected.reference}
            </p>
            <p>
              <strong>Date:</strong> {selected.date}
            </p>
            <p>
              <strong>Time:</strong> {selected.timeSlot}
            </p>
            <p>
              <strong>Guests:</strong> {selected.guests}
            </p>
            <p>
              <strong>Status:</strong> {statusLabel(selected.status)}
            </p>
            <p>
              <strong>Special request:</strong> {selected.specialRequest || "—"}
            </p>
            <div className={styles.detailActions}>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setNotice("Demo modification request recorded locally only.");
                  setSelected(null);
                }}
              >
                {t.modify}
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  setNotice("Demo cancellation request recorded locally only.");
                  setSelected(null);
                }}
              >
                {t.cancelRequest}
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
