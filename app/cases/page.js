"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Compass,
  CheckCircle2,
  CalendarDays,
  Sparkles,
  ArrowLeft,
  PhoneCall,
  Tag,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { caseStudies } from "@/lib/data/cases";
import styles from "./Cases.module.css";

export default function Cases() {
  const [selectedCategory, setSelectedCategory] = useState("همه");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(caseStudies.map((c) => c.category).filter(Boolean)),
    );
    return ["همه", ...unique];
  }, []);

  const visibleCases = useMemo(() => {
    if (selectedCategory === "همه") return caseStudies;
    return caseStudies.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <PageHero
        eyebrow="تحلیل و رویکرد پرونده‌ها"
        title="سناریوهای حقوقی نمونه"
        desc="مطالب این بخش سناریوهای آموزشی و فرضی هستند و شرح پرونده واقعی موکلان یا گزارش نتیجه واقعی محسوب نمی‌شوند."
        crumbs={[{ href: "/", label: "خانه" }, { label: "سناریوهای نمونه" }]}
        note={`${caseStudies.length.toLocaleString("fa-IR")} سناریوی تحلیلی`}
      />

      <section className={`section ${styles.section}`}>
        <div className={styles.bgGlow} aria-hidden="true" />

        <div className="container">
          {/* Category Filter Bar */}
          <div
            className={styles.filterBar}
            role="region"
            aria-label="فیلتر سناریوهای حقوقی"
          >
            <div
              className={styles.cats}
              role="tablist"
              aria-label="دسته‌بندی موضوعات حقوقی"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`${styles.catBtn} ${active ? styles.catBtnActive : ""}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <span className={styles.countBadge}>
              <Sparkles size={13} aria-hidden="true" />
              <span>
                {visibleCases.length.toLocaleString("fa-IR")} پرونده نمونه
              </span>
            </span>
          </div>

          {/* Cases Grid */}
          <div className={styles.grid}>
            {visibleCases.map((c, index) => (
              <article className={styles.card} key={c.id}>
                <span className={styles.topRule} aria-hidden="true" />

                {/* Card Header */}
                <header className={styles.cardHeader}>
                  <div className={styles.headerBadges}>
                    <span className={styles.caseNum} dir="ltr">
                      {String(c.id || index + 1).padStart(2, "0")}
                    </span>
                    <span className="tag">{c.category}</span>
                    {c.featured && (
                      <span className={styles.featuredBadge}>منتخب</span>
                    )}
                  </div>

                  {c.date && (
                    <span className={styles.dateTag}>
                      <CalendarDays size={13.5} aria-hidden="true" />
                      <span>{c.date}</span>
                    </span>
                  )}
                </header>

                <h2 className={styles.title}>{c.title}</h2>

                {/* Structured 3-Stage Analysis */}
                <div className={styles.stages}>
                  <div className={`${styles.stageBox} ${styles.challengeBox}`}>
                    <div className={styles.stageHead}>
                      <AlertTriangle size={15} aria-hidden="true" />
                      <span>چالش و مسئله حقوقی</span>
                    </div>
                    <p>{c.challenge}</p>
                  </div>

                  <div className={`${styles.stageBox} ${styles.strategyBox}`}>
                    <div className={styles.stageHead}>
                      <Compass size={15} aria-hidden="true" />
                      <span>رویکرد و بررسی اسناد</span>
                    </div>
                    <p>{c.strategy}</p>
                  </div>

                  <div className={`${styles.stageBox} ${styles.outcomeBox}`}>
                    <div className={styles.stageHead}>
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>برآیند احتمالی سناریو</span>
                    </div>
                    <p>{c.outcome}</p>
                  </div>
                </div>

                {/* Card Footer: Tags & Related Service Link */}
                <footer className={styles.cardFooter}>
                  {Array.isArray(c.tags) && c.tags.length > 0 && (
                    <div className={styles.tags} aria-label="کلیدواژه‌ها">
                      <Tag
                        size={13}
                        className={styles.tagIcon}
                        aria-hidden="true"
                      />
                      {c.tags.map((t) => (
                        <span key={t} className={styles.tagChip}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {c.categorySlug && (
                    <Link
                      href={`/services/${c.categorySlug}`}
                      className={styles.serviceLink}
                    >
                      <span>خدمات {c.category}</span>
                      <ArrowLeft size={14} aria-hidden="true" />
                    </Link>
                  )}
                </footer>
              </article>
            ))}
          </div>

          {/* Closing Consultation Strip */}
          <div className={styles.bottomCta}>
            <div className={styles.bottomCtaText}>
              <strong>موضوع شما شباهتی به یکی از این سناریوها دارد؟</strong>
              <span>
                هر پرونده جزئیات و مدارک اختصاصی خود را دارد؛ برای بررسی شرایط
                واقعی خود درخواست مشاوره ثبت کنید.
              </span>
            </div>
            <Link href="/contact" className="btn btnGold btnSm">
              <PhoneCall size={16} aria-hidden="true" />
              <span>درخواست مشاوره اختصاصی</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
