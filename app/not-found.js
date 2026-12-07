"use client";

import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { ArrowLeft, Compass, Home } from "lucide-react";
import styles from "./NotFound.module.css";

const EASE = [0.22, 1, 0.36, 1];

export default function NotFound() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={styles.wrap} dir="rtl">
        <div className={styles.backdrop} aria-hidden="true">
          <div className={styles.radialGold} />
          <div className={styles.radialDeep} />
          <div className={styles.fineGrid} />
        </div>

        <motion.div
          className={styles.panel}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <span className={styles.topBeam} aria-hidden="true" />

          <div className={styles.contentCol}>
            <span className={styles.badge}>
              <Compass size={14} aria-hidden="true" />
              <span>خطای مسیر · ۴۰۴</span>
            </span>

            <h1 className={styles.title}>صفحه مورد نظر یافت نشد</h1>

            <p className={styles.desc}>
              نشانی واردشده ممکن است تغییر کرده یا در دسترس نباشد. می‌توانید به
              صفحه اصلی بازگردید یا حوزه‌های خدمات را بررسی کنید.
            </p>

            <div className={styles.actions}>
              <Link href="/" className={styles.primaryBtn}>
                <Home size={16} aria-hidden="true" />
                <span>صفحه اصلی</span>
              </Link>

              <Link href="/services" className={styles.ghostBtn}>
                <span>خدمات حقوقی</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <motion.div
            className={styles.codeBadge}
            dir="ltr"
            aria-label="404"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          >
            <span className={styles.codeNum}>4</span>
            <motion.span
              className={styles.codeZero}
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              0
            </motion.span>
            <span className={styles.codeNum}>4</span>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
