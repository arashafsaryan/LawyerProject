import Link from "next/link";
import { ArrowLeft, PhoneCall, Sparkles } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Icon from "@/components/ui/Icon";
import ServiceImage, { serviceImage } from "@/components/common/ServiceImage";
import { practiceAreas } from "@/lib/data/services";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="تخصص‌ها و دعاوی"
        title="خدمات حقوقی"
        desc="معرفی حوزه‌های مشاوره و پیگیری حقوقی"
        crumbs={[{ href: "/", label: "خانه" }, { label: "خدمات" }]}
        note={`${practiceAreas.length.toLocaleString("fa-IR")} حوزه تخصصی`}
      />

      <section className={`section ${styles.section}`}>
        <div className={styles.bgGlow} aria-hidden="true" />

        <div className="container">
          <div className={styles.grid}>
            {practiceAreas.map((p, index) => {
              const hasImg = Boolean(serviceImage(p.slug));
              return (
                <Link
                  className={`card pageCard ${styles.card}`}
                  href={`/services/${p.slug}`}
                  key={p.slug}
                >
                  <span className={styles.topRule} aria-hidden="true" />

                  <div className={styles.cardTop}>
                    <span className={styles.indexTag} dir="ltr">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {hasImg ? (
                      <span className={styles.areaChip}>حوزه تخصصی</span>
                    ) : (
                      <span className={styles.fallbackMark} aria-hidden="true">
                        <Icon name={p.icon} size={20} />
                      </span>
                    )}
                  </div>

                  {hasImg && (
                    <div className={styles.mediaWrap}>
                      <ServiceImage slug={p.slug} />
                    </div>
                  )}

                  <div className={styles.cardBody}>
                    <h2 className={styles.title}>{p.title}</h2>
                    <p className={styles.shortDesc}>{p.short}</p>
                  </div>

                  <div className={styles.cardFooter}>
                    <span>مشاهده جزئیات</span>
                    <ArrowLeft size={15} aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom Consultation Strip */}
          <div className={styles.bottomCta}>
            <div className={styles.bottomCtaText}>
              <span className={styles.ctaEyebrow}>
                <Sparkles size={13} aria-hidden="true" />
                <span>راهنمایی پیش از اقدام</span>
              </span>
              <strong>
                مطمئن نیستید پرونده شما در کدام حوزه قرار می‌گیرد؟
              </strong>
              <span>
                شرح مختصر موضوع را ثبت کنید تا مسیر قانونی و مدارک لازم پیش از
                شروع بررسی شوند.
              </span>
            </div>

            <Link href="/contact" className="btn btnGold btnSm">
              <PhoneCall size={16} aria-hidden="true" />
              <span>درخواست مشاوره</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
