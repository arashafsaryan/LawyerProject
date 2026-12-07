import Link from "next/link";
import { ChevronLeft, Compass } from "lucide-react";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <nav className={`breadcrumb ${styles.nav}`} aria-label="مسیر صفحه">
      <ol className={styles.list}>
        <li className={styles.leadIcon} aria-hidden="true">
          <Compass size={14} />
        </li>

        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          const hasLink = Boolean(item.href) && !isLast;

          return (
            <li key={`${item.label}-${i}`} className={styles.item}>
              {hasLink ? (
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              ) : (
                <span
                  className={isLast ? styles.current : styles.muted}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <span className={styles.sepBox} aria-hidden="true">
                  <ChevronLeft size={13} className="crumbSep" />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
