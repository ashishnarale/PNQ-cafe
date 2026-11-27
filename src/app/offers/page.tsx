"use client";

import { SafeImage as Image } from "@/components/common/SafeImage";
import { useState } from "react";
import { useApp } from "@/context/AppProviders";
import { demoOffers, loyaltyRewards, demoCustomerAccount } from "@/data/dashboard";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/common/Button";
import styles from "./offers.module.css";

export default function OffersPage() {
  const { dictionary } = useApp();
  const t = dictionary.offers;
  const [message, setMessage] = useState<string | null>(null);
  const customer = demoCustomerAccount;
  const progress =
    customer.membership === "platinum"
      ? 100
      : customer.membership === "gold"
        ? Math.min(100, Math.round((customer.loyaltyPoints / 600) * 100))
        : Math.min(100, Math.round((customer.loyaltyPoints / 300) * 100));

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.offerGrid}>
            {demoOffers.map((offer, i) => (
              <Reveal key={offer.id} delay={i * 0.05} className={styles.offerCard}>
                {offer.image ? (
                  <div className={styles.image}>
                    <Image src={offer.image} alt={offer.title} fill sizes="420px" className={styles.cover} />
                  </div>
                ) : null}
                <div className={styles.body}>
                  <div className={styles.tags}>
                    <span className="badge badge--gold">{offer.code ?? "OFFER"}</span>
                    <span className={offer.isActive ? "badge badge--success" : "badge badge--danger"}>
                      {offer.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <h2>{offer.title}</h2>
                  <p>{offer.description}</p>
                  <p className={styles.meta}>
                    {offer.discountType === "percentage"
                      ? `${offer.discountValue}% off`
                      : `₹${offer.discountValue} off`}{" "}
                    · {offer.startDate} – {offer.endDate}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.loyalty}>
            <h2>{t.loyaltyTitle}</h2>
            <div className={styles.loyaltyGrid}>
              <div className={styles.pointsCard}>
                <p>{t.points}</p>
                <strong>{customer.loyaltyPoints}</strong>
                <p>
                  {t.membership}: {t.levels[customer.membership]}
                </p>
                <div className={styles.progressTrack} aria-label={t.progress}>
                  <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                </div>
                <small>{t.progress}</small>
              </div>
              <div className={styles.rewards}>
                {loyaltyRewards.map((reward) => (
                  <div key={reward.id} className={styles.rewardCard}>
                    <div>
                      <h3>{reward.title}</h3>
                      <p>{reward.description}</p>
                      <span className="badge badge--soft">{reward.pointsRequired} pts</span>
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        setMessage(
                          `Demo only: redeem request for “${reward.title}” was not sent to a server.`,
                        )
                      }
                    >
                      {t.redeem}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
            {message ? <p className={styles.message}>{message}</p> : null}
          </Reveal>
        </div>
      </section>
    </>
  );
}
