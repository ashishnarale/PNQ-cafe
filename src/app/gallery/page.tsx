"use client";

import { useApp } from "@/context/AppProviders";
import { Reveal } from "@/components/common/Reveal";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";

export default function GalleryPage() {
  const { dictionary } = useApp();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{dictionary.gallery.title}</h1>
            <p>{dictionary.gallery.subtitle}</p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <GalleryExplorer />
        </div>
      </section>
    </>
  );
}
