import Link from "next/link";
import { ArrowLeft, Compass, PhoneCall } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import { practiceAreas } from "@/lib/data/services";
import styles from "./PracticeAreas.module.css";

export default function PracticeAreas() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.topGlow} aria-hidden="true" />

      <div className="container">
        <SectionHead
          center
          eyebrow="حوزه‌های وکالت"
          title={`تخصص در ${practiceAreas.length.toLocaleString("fa-IR")} حوزه کلیدی حقوقی`}
          desc={`هر حوزه، تجربه و رویکرد اختصاصی خودش را می‌طلبد؛ من با تمرکز بر همین ${practiceAreas.length.toLocaleString("fa-IR")} حوزه، عمق تخصصی لازم را برای پرونده شما فراهم می‌کنم.`}
        />

        <div className={styles.grid}>
          {practiceAreas.map((area, i) => (
            <Reveal
              key={area.slug}
              delay={(i % 4) * 0.06}
              className={styles.revealItem}
            >
              <Link href={`/services/${area.slug}`} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.iconWrap}>
                    <Icon name={area.icon} size={24} />
                  </span>
                  <span className={styles.cardIndex} dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className={styles.cardTitle}>{area.title}</h3>
                <p className={styles.cardDesc}>{area.short}</p>

                <div className={styles.cardFooter}>
                  <span className={styles.more}>
                    جزئیات حوزه
                    <ArrowLeft
                      size={15}
                      className={styles.moreArrow}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className={styles.bottomBar}>
            <div className={styles.bottomInfo}>
              <span className={styles.bottomBadge}>
                <Compass size={15} aria-hidden="true" />
                <span>راهنمای انتخاب مسیر حقوقی</span>
              </span>
              <p className={styles.bottomText}>
                برای مشاهده فهرست کامل خدمات یا دریافت راهنمایی اولیه درباره نوع
                پرونده خود، از مسیرهای زیر اقدام کنید.
              </p>
            </div>

            <div className={styles.bottomActions}>
              <Link href="/services" className={styles.allServicesLink}>
                <span>مشاهده همه خدمات</span>
                <ArrowLeft size={16} aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn btnGold btnSm">
                <PhoneCall size={15} aria-hidden="true" />
                <span>درخواست مشاوره</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
