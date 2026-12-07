"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Reveal from "./Reveal";
import styles from "./StatsBar.module.css";

function toFa(n) {
  return n.toLocaleString("fa-IR");
}

function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setN(value);
      return;
    }

    const dur = 1400;
    const start = performance.now();
    let raf;

    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(value * eased));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={styles.num} dir="ltr">
      {toFa(n)}
      {suffix}
    </span>
  );
}

export default function StatsBar({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div
      className={styles.wrap}
      role="region"
      aria-label="آمار و شاخص‌های عملکرد"
    >
      <span className={styles.topAccent} aria-hidden="true" />
      <span className={styles.bottomAccent} aria-hidden="true" />

      {items.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06} className={styles.cell}>
          <span className={styles.indexTag} dir="ltr">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className={styles.value}>
            <Counter value={s.value} suffix={s.suffix} />
          </span>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.label}>{s.label}</span>
        </Reveal>
      ))}
    </div>
  );
}
