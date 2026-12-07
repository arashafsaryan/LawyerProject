import Link from "next/link";
import { ArrowLeft, Scale, FileCheck2 } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { caseStudies } from "@/lib/data/cases";
import styles from "./CaseHighlights.module.css";

export default function CaseHighlights() {
  const featured = caseStudies.filter((c) => c.featured).slice(0, 3);

  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.bgAccent} aria-hidden="true" />

      <div className="container">
        <SectionHead
          center
          eyebrow="سناریوهای حقوقی نمونه"
          title="بررسی رویکردها در موقعیت‌های فرضی"
          desc="این سناریوها صرفاً آموزشی و نمایشی‌اند و شرح پرونده واقعی موکلان یا نتایج تأییدشده نیستند."
        />

        <div className={styles.grid}>
          {featured.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08} className={styles.revealItem}>
              <Link href="/cases" className={styles.card}>
                <div className={styles.cardTop}>
                  <span className="tag">{c.category}</span>
                  <div className={styles.metaGroup}>
                    <span className={styles.caseCode}>سناریوی نمونه</span>
                  </div>
                </div>

                <h3 className={styles.title}>{c.title}</h3>

                <p className={styles.challenge}>{c.challenge}</p>

                <div className={styles.outcome}>
                  <span className={styles.outcomeIcon} aria-hidden="true">
                    <Scale size={16} />
                  </span>
                  <div className={styles.outcomeBody}>
                    <span className={styles.outcomeLabel}>برآیند احتمالی سناریو</span>
                    <span>{c.outcome}</span>
                  </div>
                </div>

                {Array.isArray(c.tags) && c.tags.length > 0 && (
                  <div className={styles.tags}>
                    {c.tags.map((t) => (
                      <span key={t} className={styles.tag}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className={styles.moreBar}>
            <div className={styles.moreInfo}>
              <FileCheck2
                size={17}
                className={styles.moreIcon}
                aria-hidden="true"
              />
              <span>
                برای مشاهده سناریوهای آموزشی بیشتر، وارد بخش مطالعات موردی شوید.
              </span>
            </div>

            <Link href="/cases" className="btn btnDark btnSm">
              <span>مشاهده همه سناریوهای نمونه</span>
              <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
