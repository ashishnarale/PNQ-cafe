"use client";

import { useApp } from "@/context/AppProviders";
import { Reveal } from "@/components/common/Reveal";
import { MenuExplorer } from "@/components/menu/MenuExplorer";

export default function MenuPage() {
  const { dictionary } = useApp();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{dictionary.demoBadge}</span>
            <h1>{dictionary.menu.title}</h1>
            <p>{dictionary.menu.subtitle}</p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <MenuExplorer />
        </div>
      </section>
    </>
  );
}
