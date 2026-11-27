"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AccessDenied } from "@/components/dashboard/AccessDenied";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { useApp } from "@/context/AppProviders";
import { siteConfig } from "@/config/site";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminSettingsPage() {
  const { role } = useApp();
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({
    businessName: siteConfig.name,
    tagline: siteConfig.tagline,
    address: siteConfig.contact.address,
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    autoApprove: false,
    sameDayBooking: true,
    advanceBookingDays: 30,
    bookingDurationMinutes: 90,
    cleaningBufferMinutes: 15,
    minGuests: 1,
    maxGuests: 8,
    paymentPolicy: "Pay at cafe unless a deposit is requested (demo policy text).",
    refundPolicy: "Cancellations within 24 hours may not be refundable (demo policy text).",
    refundWindowHours: 24,
    whatsappNotif: true,
    emailNotif: true,
    instagram: siteConfig.social.instagram,
    facebook: siteConfig.social.facebook,
    language: "en",
    currency: "INR",
    seoTitle: "Cafe PNQ — Premium Coffee & Dining",
    seoDescription: siteConfig.description,
    backupEnabled: false,
  });

  if (role !== "owner") {
    return <AccessDenied />;
  }

  const save = () => {
    setToast("Settings saved (demo only — not persisted)");
    window.setTimeout(() => setToast(null), 3500);
  };

  const patch = (key: keyof typeof form, value: string | boolean | number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader
        title="Settings"
        subtitle="Business configuration for the Cafe PNQ demo environment."
        action={
          <Button size="sm" onClick={save}>
            Save settings
          </Button>
        }
      />

      {toast ? <p className={page.toast}>{toast}</p> : null}

      <SettingsSection title="Business info">
        <Field label="Business name" value={form.businessName} onChange={(v) => patch("businessName", v)} />
        <Field label="Tagline" value={form.tagline} onChange={(v) => patch("tagline", v)} />
        <Row>
          <Field label="Address" value={form.address} onChange={(v) => patch("address", v)} />
          <Field label="Phone" value={form.phone} onChange={(v) => patch("phone", v)} />
        </Row>
        <Field label="Email" value={form.email} onChange={(v) => patch("email", v)} />
      </SettingsSection>

      <SettingsSection title="Booking settings">
        <label className={page.actionsCell}>
          <input type="checkbox" checked={form.autoApprove} onChange={(e) => patch("autoApprove", e.target.checked)} />
          Auto-approve bookings (demo)
        </label>
        <label className={page.actionsCell}>
          <input type="checkbox" checked={form.sameDayBooking} onChange={(e) => patch("sameDayBooking", e.target.checked)} />
          Allow same-day booking
        </label>
        <Row>
          <Field label="Advance booking window (days)" type="number" value={String(form.advanceBookingDays)} onChange={(v) => patch("advanceBookingDays", Number(v))} />
          <Field label="Booking duration (minutes)" type="number" value={String(form.bookingDurationMinutes)} onChange={(v) => patch("bookingDurationMinutes", Number(v))} />
        </Row>
        <Row>
          <Field label="Cleaning buffer (minutes)" type="number" value={String(form.cleaningBufferMinutes)} onChange={(v) => patch("cleaningBufferMinutes", Number(v))} />
          <Field label="Minimum guests" type="number" value={String(form.minGuests)} onChange={(v) => patch("minGuests", Number(v))} />
        </Row>
        <Field label="Maximum guests / capacity" type="number" value={String(form.maxGuests)} onChange={(v) => patch("maxGuests", Number(v))} />
      </SettingsSection>

      <SettingsSection title="Payment & refund policy">
        <Field label="Payment policy" value={form.paymentPolicy} onChange={(v) => patch("paymentPolicy", v)} textarea />
        <Field label="Refund policy" value={form.refundPolicy} onChange={(v) => patch("refundPolicy", v)} textarea />
        <Field
          label="Refund window (hours)"
          type="number"
          value={String(form.refundWindowHours)}
          onChange={(v) => patch("refundWindowHours", Number(v))}
        />
      </SettingsSection>

      <SettingsSection title="Notifications">
        <label className={page.actionsCell}>
          <input type="checkbox" checked={form.whatsappNotif} onChange={(e) => patch("whatsappNotif", e.target.checked)} />
          WhatsApp notifications
        </label>
        <label className={page.actionsCell}>
          <input type="checkbox" checked={form.emailNotif} onChange={(e) => patch("emailNotif", e.target.checked)} />
          Email notifications
        </label>
      </SettingsSection>

      <SettingsSection title="Social links">
        <Row>
          <Field label="Instagram" value={form.instagram} onChange={(v) => patch("instagram", v)} />
          <Field label="Facebook" value={form.facebook} onChange={(v) => patch("facebook", v)} />
        </Row>
      </SettingsSection>

      <SettingsSection title="Language & currency">
        <Row>
          <div className="field">
            <label htmlFor="settings-lang">Language</label>
            <select id="settings-lang" value={form.language} onChange={(e) => patch("language", e.target.value)}>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="settings-currency">Currency</label>
            <select id="settings-currency" value={form.currency} onChange={(e) => patch("currency", e.target.value)}>
              <option value="INR">INR</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
            </select>
          </div>
        </Row>
      </SettingsSection>

      <SettingsSection title="SEO">
        <Field label="SEO title" value={form.seoTitle} onChange={(v) => patch("seoTitle", v)} />
        <Field label="Meta description" value={form.seoDescription} onChange={(v) => patch("seoDescription", v)} textarea />
      </SettingsSection>

      <SettingsSection title="Backup">
        <label className={page.actionsCell}>
          <input type="checkbox" checked={form.backupEnabled} onChange={(e) => patch("backupEnabled", e.target.checked)} />
          Enable nightly demo backup (placeholder)
        </label>
      </SettingsSection>
    </div>
  );
}

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={`card-surface ${page.panel} form-grid`}>
      <h2 style={{ fontSize: "1.05rem" }}>{title}</h2>
      {children}
    </section>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="form-row">{children}</div>;
}

function Field({
  label,
  value,
  onChange,
  textarea,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  type?: string;
}) {
  const id = `settings-${label.toLowerCase().replace(/\s/g, "-")}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {textarea ? (
        <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}