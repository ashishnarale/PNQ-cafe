"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { isValidEmail, isValidIndianMobile } from "@/lib/utils";
import type { EnquiryCategory } from "@/types";
import styles from "./contact.module.css";

/** Publicly listed Cafe PNQ location — Contact page only. */
const CAFE_PNQ_ADDRESS =
  "Ground Floor, Swapnali Apartment, Late GA Kulkarni Path, Kothrud, Pune, Maharashtra 411038, India.";

const mapsQuery = encodeURIComponent(CAFE_PNQ_ADDRESS);
const mapsEmbedSrc = `https://www.google.com/maps?q=${mapsQuery}&z=17&output=embed`;
const mapsDirectionsHref = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

const categories: EnquiryCategory[] = [
  "general",
  "birthday",
  "private_events",
  "group_reservations",
  "collaboration",
  "other",
];

export default function ContactPage() {
  const { dictionary } = useApp();
  const t = dictionary.contact;
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    category: "general" as EnquiryCategory,
    message: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = dictionary.booking.errors.fullName;
    if (!isValidEmail(form.email)) next.email = dictionary.booking.errors.email;
    if (!isValidIndianMobile(form.mobile)) next.mobile = dictionary.booking.errors.mobile;
    if (!form.message.trim()) next.message = "Please enter a message.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  };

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
        <div className={`container ${styles.layout}`}>
          <Reveal className={styles.info}>
            <div className={styles.infoCard}>
              <MapPin size={18} />
              <div>
                <h3>{t.address}</h3>
                <p className={styles.addressText}>{CAFE_PNQ_ADDRESS}</p>
                <a
                  className={styles.directions}
                  href={mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.getDirections}
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Phone size={18} />
              <div>
                <h3>{t.phone}</h3>
                <p>{siteConfig.contact.phone}</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Mail size={18} />
              <div>
                <h3>{t.email}</h3>
                <p>{siteConfig.contact.email}</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Clock size={18} />
              <div>
                <h3>{t.hours}</h3>
                {siteConfig.contact.hours.map((h) => (
                  <p key={h.day}>
                    {h.day}: {h.time}
                  </p>
                ))}
              </div>
            </div>
            <a className={styles.whatsapp} href="#" aria-label={dictionary.common.whatsapp}>
              <MessageCircle size={18} />
              {dictionary.common.whatsapp}
            </a>
            <div className={styles.mapWrap}>
              <iframe
                className={styles.map}
                title={`${dictionary.brand} — ${t.map}`}
                src={mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className={styles.formCard}>
            <h2>{t.formTitle}</h2>
            {sent ? (
              <p className={styles.success}>{t.success}</p>
            ) : (
              <form className="form-grid" onSubmit={onSubmit} noValidate>
                <div className="field">
                  <label htmlFor="c-name">
                    {t.fullName}
                    <span className="req">*</span>
                  </label>
                  <input
                    id="c-name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                  {errors.fullName ? <p className="field-error">{errors.fullName}</p> : null}
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="c-email">
                      {t.email}
                      <span className="req">*</span>
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email ? <p className="field-error">{errors.email}</p> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="c-mobile">
                      {dictionary.booking.mobile}
                      <span className="req">*</span>
                    </label>
                    <input
                      id="c-mobile"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    />
                    {errors.mobile ? <p className="field-error">{errors.mobile}</p> : null}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="c-category">{t.enquiryCategory}</label>
                  <select
                    id="c-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as EnquiryCategory })}
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {t.categories[c]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="c-message">
                    {t.message}
                    <span className="req">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  {errors.message ? <p className="field-error">{errors.message}</p> : null}
                </div>
                <Button type="submit" variant="primary">
                  {dictionary.common.sendMessage}
                </Button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
