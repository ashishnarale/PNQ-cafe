"use client";

import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { timeSlots } from "@/data/bookings";
import { Button } from "@/components/common/Button";
import { generateDemoBookingReference, isValidEmail, isValidIndianMobile } from "@/lib/utils";
import styles from "./BookingForm.module.css";

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  date: string;
  timeSlot: string;
  guests: string;
  specialRequest: string;
}

const initial: FormState = {
  fullName: "",
  mobile: "",
  email: "",
  date: "",
  timeSlot: "",
  guests: "2",
  specialRequest: "",
};

export function BookingForm() {
  const { dictionary } = useApp();
  const t = dictionary.booking;
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const enabledSlots = useMemo(() => timeSlots.filter((s) => s.isEnabled), []);

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = t.errors.fullName;
    if (!isValidIndianMobile(form.mobile)) next.mobile = t.errors.mobile;
    if (form.email && !isValidEmail(form.email)) next.email = t.errors.email;
    if (!form.date) next.date = t.errors.date;
    if (!form.timeSlot) next.timeSlot = t.errors.timeSlot;
    if (!form.guests) next.guests = t.errors.guests;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setReference(generateDemoBookingReference());
    setSubmitting(false);
  };

  if (reference) {
    return (
      <div className={styles.success}>
        <CheckCircle2 size={42} className={styles.successIcon} />
        <h2>{t.successTitle}</h2>
        <p>{t.successText}</p>
        <div className={styles.refBox}>
          <span>{t.reference}</span>
          <strong>{reference}</strong>
          <span className="badge badge--warning">{t.statusPending}</span>
        </div>
        <div className={styles.summary}>
          <p>
            <strong>{t.fullName}:</strong> {form.fullName}
          </p>
          <p>
            <strong>{t.mobile}:</strong> {form.mobile}
          </p>
          <p>
            <strong>{t.date}:</strong> {form.date}
          </p>
          <p>
            <strong>{t.timeSlot}:</strong> {form.timeSlot}
          </p>
          <p>
            <strong>{t.guests}:</strong> {form.guests}
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setReference(null);
            setForm(initial);
          }}
        >
          {t.bookAnother}
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <p className={styles.note}>{t.guestBookingNote}</p>
        <div className="form-grid">
          <div className="form-row">
            <div className="field">
              <label htmlFor="fullName">
                {t.fullName}
                <span className="req">*</span>
              </label>
              <input
                id="fullName"
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                autoComplete="name"
              />
              {errors.fullName ? <p className="field-error">{errors.fullName}</p> : null}
            </div>
            <div className="field">
              <label htmlFor="mobile">
                {t.mobile}
                <span className="req">*</span>
              </label>
              <input
                id="mobile"
                value={form.mobile}
                onChange={(e) => update("mobile", e.target.value)}
                inputMode="numeric"
                placeholder="9876543210"
                autoComplete="tel"
              />
              {errors.mobile ? <p className="field-error">{errors.mobile}</p> : null}
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">
              {t.email} <span style={{ color: "var(--color-muted)", fontWeight: 400 }}>({dictionary.common.optional})</span>
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              autoComplete="email"
            />
            {errors.email ? <p className="field-error">{errors.email}</p> : null}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="date">
                {t.date}
                <span className="req">*</span>
              </label>
              <input
                id="date"
                type="date"
                value={form.date}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => update("date", e.target.value)}
              />
              {errors.date ? <p className="field-error">{errors.date}</p> : null}
            </div>
            <div className="field">
              <label htmlFor="guests">
                {t.guests}
                <span className="req">*</span>
              </label>
              <select id="guests" value={form.guests} onChange={(e) => update("guests", e.target.value)}>
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
              {errors.guests ? <p className="field-error">{errors.guests}</p> : null}
            </div>
          </div>

          <div className="field">
            <span className={styles.slotLabel}>
              {t.timeSlot}
              <span className="req">*</span>
            </span>
            <div className={styles.slots}>
              {enabledSlots.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  className={form.timeSlot === slot.label ? styles.slotActive : undefined}
                  onClick={() => update("timeSlot", slot.label)}
                >
                  {slot.label}
                </button>
              ))}
            </div>
            {errors.timeSlot ? <p className="field-error">{errors.timeSlot}</p> : null}
          </div>

          <div className="field">
            <label htmlFor="specialRequest">
              {t.specialRequest}{" "}
              <span style={{ color: "var(--color-muted)", fontWeight: 400 }}>({dictionary.common.optional})</span>
            </label>
            <textarea
              id="specialRequest"
              value={form.specialRequest}
              onChange={(e) => update("specialRequest", e.target.value)}
            />
          </div>
        </div>

        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? t.submitting : t.submit}
        </Button>
      </form>

      <aside className={styles.summaryPanel}>
        <h3>{t.summary}</h3>
        <ul>
          <li>
            <span>{t.fullName}</span>
            <strong>{form.fullName || "—"}</strong>
          </li>
          <li>
            <span>{t.mobile}</span>
            <strong>{form.mobile || "—"}</strong>
          </li>
          <li>
            <span>{t.date}</span>
            <strong>{form.date || "—"}</strong>
          </li>
          <li>
            <span>{t.timeSlot}</span>
            <strong>{form.timeSlot || "—"}</strong>
          </li>
          <li>
            <span>{t.guests}</span>
            <strong>{form.guests || "—"}</strong>
          </li>
        </ul>
        <p className={styles.panelNote}>{dictionary.demoNotice}</p>
      </aside>
    </div>
  );
}
