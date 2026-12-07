"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, Quote } from "lucide-react";
import styles from "./Gallery.module.css";

export default function GalleryGrid({ items = [], categories = [] }) {
  const safeCategories = Array.isArray(categories) ? categories : [];
  const [activeCategory, setActiveCategory] = useState(safeCategories[0] || "");

  const visibleItems =
    !activeCategory || activeCategory === safeCategories[0]
      ? items
      : items.filter((item) => item.cat === activeCategory);

  return (
    <div className="container">
      {safeCategories.length > 0 && (
        <div
          className={styles.filterBar}
          role="region"
          aria-label="فیلتر گالری"
        >
          <div
            className={styles.filters}
            role="group"
            aria-label="دسته‌بندی تصاویر گالری"
          >
            {safeCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`${styles.filter} ${isActive ? styles.filterActive : ""}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className={styles.countBadge}>
            <Sparkles size={13} aria-hidden="true" />
            <span>{visibleItems.length.toLocaleString("fa-IR")} مورد</span>
          </span>
        </div>
      )}

      <div className={styles.gallery}>
        {visibleItems.map((item, index) => {
          const hasImage = Boolean(item.image);
          const layout = item.layout || (hasImage ? "desk" : "textOnly");
          const isPortrait = item.tone === "portrait";
          const isTextCard = !hasImage || layout === "textOnly";

          return (
            <figure
              key={item.id ?? `${item.title}-${index}`}
              className={[
                styles.item,
                styles[layout] || styles.desk,
                isPortrait ? styles.portrait : "",
                isTextCard ? styles.textCard : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className={styles.topRule} aria-hidden="true" />
              <span className={styles.indexTag} dir="ltr">
                {String(index + 1).padStart(2, "0")}
              </span>

              {hasImage && (
                <Image
                  src={item.image}
                  alt={item.alt || item.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 60vw"
                  priority={item.layout === "featured"}
                />
              )}

              {!hasImage && (
                <div className={styles.editorialBackdrop} aria-hidden="true">
                  <Quote size={26} />
                </div>
              )}

              <figcaption className={styles.caption}>
                <span className={styles.catLabel}>{item.cat}</span>
                <strong className={styles.itemTitle}>{item.title}</strong>
                {isTextCard && item.alt && (
                  <p className={styles.cardDesc}>{item.alt}</p>
                )}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
