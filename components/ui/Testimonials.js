"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
} from "lucide-react";
import styles from "./Testimonials.module.css";

const EASE = [0.22, 1, 0.36, 1];

export default function Testimonials({ items = [] }) {
  const [idx, setIdx] = useState(0);
  const count = Array.isArray(items) ? items.length : 0;

  const go = useCallback(
    (dir) => {
      if (count === 0) return;
      setIdx((i) => (i + dir + count) % count);
    },
    [count],
  );

  if (count === 0) return null;

  const current = items[idx] || {};
  const ratingCount = Math.max(0, Math.min(5, Number(current.rating) || 5));

  return (
    <div className={styles.wrap} role="region" aria-label="دیدگاه موکلان">
      <div className={styles.stage}>
        <AnimatePresence mode="wait">
          <motion.figure
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE }}
            className={styles.card}
          >
            <span className={styles.topRule} aria-hidden="true" />

            <div className={styles.cardTop}>
              <span className={styles.quoteBadge} aria-hidden="true">
                <Quote size={20} />
              </span>
              <span className={styles.counter} dir="ltr">
                {String(idx + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
            </div>

            <blockquote className={styles.text}>{current.text}</blockquote>

            <div
              className={styles.stars}
              aria-label={`امتیاز ${ratingCount.toLocaleString("fa-IR")} از ۵`}
            >
              {Array.from({ length: ratingCount }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill="currentColor"
                  strokeWidth={0}
                  aria-hidden="true"
                />
              ))}
            </div>

            <figcaption className={styles.by}>
              <span className={styles.avatar} aria-hidden="true">
                {current.initials}
              </span>
              <span className={styles.byInfo}>
                <strong>{current.name}</strong>
                <small>{current.role}</small>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className={styles.controls}>
        <div className={styles.dots} role="tablist" aria-label="انتخاب دیدگاه">
          {items.map((item, i) => {
            const active = i === idx;
            return (
              <button
                key={item.name ? `${item.name}-${i}` : i}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.dot} ${active ? styles.dotActive : ""}`}
                onClick={() => setIdx(i)}
                aria-label={`مشاهده نظر ${(i + 1).toLocaleString("fa-IR")}`}
              />
            );
          })}
        </div>

        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(1)}
            aria-label="دیدگاه بعدی"
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(-1)}
            aria-label="دیدگاه قبلی"
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className={styles.sampleNote}>
        <ShieldCheck size={15} aria-hidden="true" />
        <span>
          نظرات فوق نمونه و نمایشی است و به‌دلیل رازداری حرفه‌ای، هویت موکلان
          محفوظ می‌ماند.
        </span>
      </p>
    </div>
  );
}
