import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import styles from "./AboutPreview.module.css";

const HIGHLIGHTS = [
  "بررسی دقیق اسناد و اطلاعات پرونده",
  "توضیح روشن درباره مسیرهای حقوقی پیش‌رو",
  "پیگیری منظم مراحل رسیدگی",
  "رعایت محرمانگی اطلاعات موکل",
];

export default function AboutPreview() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.bgAccent} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.artCol}>
          <div className={styles.frameOuter}>
            <div className={styles.frame}>
              <Image
                src="/images/office/law-office-interior.webp"
                alt="فضای داخلی دفتر وکالت"
                width={900}
                height={1100}
                sizes="(max-width: 920px) 90vw, 42vw"
                className={styles.officeImage}
              />
              <div className={styles.imageScrim} aria-hidden="true" />

              <div className={styles.experience}>
                <span className={styles.expBadge}>
                  <Sparkles size={12} aria-hidden="true" />
                  <span>معرفی خدمات</span>
                </span>
                <span className={styles.expNum} dir="ltr">
                  حقوقی
                </span>
                <span className={styles.expLabel}>
                  بررسی متناسب با هر موضوع
                </span>
              </div>

              <div className={styles.frameCaption}>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>
                  محیطی رسمی، منظم و کاملاً محرمانه برای مشاوره و پیگیری
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className={styles.contentCol}>
          <SectionHead
            eyebrow="درباره این وب‌سایت"
            title="رویکردی روشن در مسیر پیگیری حقوقی"
            desc="این وب‌سایت نمونه‌ای نمایشی برای معرفی خدمات حقوقی است. اطلاعات سوابق و دستاوردها باید پیش از انتشار با اطلاعات تأییدشده جایگزین شوند. در هر پرونده، راهکار پس از بررسی مدارک و شرایط اختصاصی پیشنهاد می‌شود."
          />

          <Reveal>
            <ul className={styles.points}>
              {HIGHLIGHTS.map((item, idx) => (
                <li key={item} className={styles.pointItem}>
                  <span className={styles.pointIndex}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <CheckCircle2
                    size={18}
                    className={styles.pointIcon}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className={styles.footerRow}>
              <Link href="/about" className="btn btnDark">
                آشنایی بیشتر
                <ArrowLeft size={17} aria-hidden="true" />
              </Link>
              <span className={styles.trustNote}>
                شفافیت در روند کار و پاسخگویی مرحله‌به‌مرحله
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
