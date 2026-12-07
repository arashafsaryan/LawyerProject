import { ShieldCheck, Scale } from "lucide-react";
import Reveal from "./Reveal";
import Breadcrumb from "./Breadcrumb";
import styles from "./PageHero.module.css";

export default function PageHero({
  eyebrow,
  title,
  desc,
  crumbs,
  note = "بررسی دقیق و محرمانه",
}) {
  return (
    <section className={`pageHero ${styles.hero}`}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.gridMesh} />
        <div className={styles.goldGlow} />
      </div>
      <span className={styles.topRule} aria-hidden="true" />

      <div className={`container heroInner ${styles.inner}`}>
        <div className={styles.topBar}>
          {crumbs && crumbs.length > 0 ? (
            <Breadcrumb items={crumbs} />
          ) : (
            <span />
          )}

          {eyebrow && (
            <span className={`eyebrow ${styles.eyebrow}`}>
              <Scale size={13} aria-hidden="true" />
              <span>{eyebrow}</span>
            </span>
          )}
        </div>

        <Reveal y={12} className={styles.mainRow}>
          <div className={styles.headingGroup}>
            <h1 className={`pageTitle ${styles.title}`}>{title}</h1>
            {desc && <p className={`pageDesc ${styles.desc}`}>{desc}</p>}
          </div>

          {note && (
            <div className={styles.sidePlaque}>
              <ShieldCheck size={16} aria-hidden="true" />
              <span>{note}</span>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
