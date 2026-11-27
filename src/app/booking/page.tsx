"use client";

import { useApp } from "@/context/AppProviders";
import { Reveal } from "@/components/common/Reveal";
import { BookingForm } from "@/components/booking/BookingForm";

export default function BookingPage() {
  const { dictionary } = useApp();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{dictionary.booking.title}</h1>
            <p>{dictionary.booking.subtitle}</p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
