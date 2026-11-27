"use client";

import { useMemo, useState } from "react";
import { SafeImage as Image } from "@/components/common/SafeImage";
import { Search } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { menuItems, menuCategories } from "@/data/menu";
import type { MenuCategory } from "@/types";
import { Price } from "@/components/common/Price";
import { Reveal } from "@/components/common/Reveal";
import styles from "./MenuExplorer.module.css";

type SortMode = "featured" | "price-asc" | "price-desc";

export function MenuExplorer() {
  const { dictionary } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<MenuCategory | "all">("all");
  const [sort, setSort] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    let items = [...menuItems];
    if (category !== "all") items = items.filter((i) => i.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(
        (i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q),
      );
    }
    if (sort === "price-asc") items.sort((a, b) => a.priceInr - b.priceInr);
    if (sort === "price-desc") items.sort((a, b) => b.priceInr - a.priceInr);
    if (sort === "featured") {
      items.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.name.localeCompare(b.name));
    }
    return items;
  }, [query, category, sort]);

  return (
    <div>
      <div className={styles.controls}>
        <label className={styles.search}>
          <Search size={16} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dictionary.menu.searchPlaceholder}
            aria-label={dictionary.common.search}
          />
        </label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortMode)}
          aria-label={dictionary.common.sort}
        >
          <option value="featured">{dictionary.menu.sortFeatured}</option>
          <option value="price-asc">{dictionary.menu.sortPriceAsc}</option>
          <option value="price-desc">{dictionary.menu.sortPriceDesc}</option>
        </select>
      </div>

      <div className={styles.filters} role="tablist" aria-label={dictionary.common.filter}>
        <button
          type="button"
          className={category === "all" ? styles.active : undefined}
          onClick={() => setCategory("all")}
        >
          {dictionary.menu.allCategories}
        </button>
        {menuCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={category === cat ? styles.active : undefined}
            onClick={() => setCategory(cat)}
          >
            {dictionary.menu.categories[cat]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">{dictionary.menu.noResults}</p>
      ) : (
        <div className={styles.grid}>
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={(i % 6) * 0.04} className={styles.card}>
              <div className={styles.image}>
                <Image src={item.image} alt={item.name} fill sizes="320px" className={styles.cover} />
                <div className={styles.badges}>
                  {item.isBestseller ? <span className="badge badge--gold">{dictionary.common.bestseller}</span> : null}
                  {item.isRecommended ? (
                    <span className="badge badge--soft">{dictionary.common.recommended}</span>
                  ) : null}
                </div>
              </div>
              <div className={styles.body}>
                <div className={styles.meta}>
                  <span>{dictionary.menu.categories[item.category]}</span>
                  <span className={item.isAvailable ? "badge badge--success" : "badge badge--danger"}>
                    {item.isAvailable ? dictionary.common.available : dictionary.common.unavailable}
                  </span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <strong>
                  <Price amountInr={item.priceInr} />
                </strong>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
