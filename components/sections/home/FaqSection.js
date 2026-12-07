"use client";

import Link from "next/link";
import { ArrowLeft, HelpCircle, ShieldCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { faqs } from "@/lib/data/faq";
import styles from "./FaqSection.module.css";

export default function FaqSection() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.bgAccent} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.introCol}>
          <SectionHead
            eyebrow="پرسش‌های متداول"
            title="پاسخ روشن به پرسش‌های شما"
            desc="پرسش‌هایی که بیشتر موکلان در نخستین جلسه مطرح می‌کنند؛ اگر پرسش شما در فهرست نیست، در جلسه مشاوره پاسخ دقیق می‌گیرید."
          />

          <Reveal delay={0.08}>
            <div className={styles.sideCard}>
              <span className={styles.topRule} aria-hidden="true" />

              <div className={styles.sideHead}>
                <span className={styles.sideIcon} aria-hidden="true">
                  <HelpCircle size={22} />
                </span>
                <div>
                  <span className={styles.sideEyebrow}>راهنمای مشاوره</span>
                  <strong>پرسش دیگری دارید؟</strong>
                </div>
              </div>

              <p className={styles.sideDesc}>
                در جلسه مشاوره، هر پرسش حقوقی شما پاسخ شفاف می‌گیرد و مسیر بررسی
                پرونده بر اساس مدارک موجود مشخص می‌شود.
              </p>

              <div className={styles.sideFooter}>
                <span className={styles.privacyNote}>
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>مشاوره با رعایت محرمانگی</span>
                </span>
                <Link href="/contact" className={styles.askLink}>
                  <span>ثبت پرسش</span>
                  <ArrowLeft size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className={styles.accordionCol}>
          <div className={styles.accordionShell}>
            <div className={styles.shellHeader}>
              <span className={styles.shellTitle}>موضوعات پرتکرار موکلان</span>
              <span className={styles.shellCount} dir="ltr">
                {faqs.length.toLocaleString("fa-IR")} پرسش
              </span>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
