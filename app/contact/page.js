import Image from "next/image";
import { MapPin, PhoneCall, Mail, Clock, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ConsultForm from "@/components/ui/ConsultForm";
import { site } from "@/lib/data/site";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      <PageHero
        title="تماس و درخواست مشاوره"
        desc="فرم را تکمیل کنید تا درخواست شما برای هماهنگی مشاوره ثبت شود."
        crumbs={[{ href: "/", label: "خانه" }, { label: "تماس" }]}
      />

      <section className={`section ${styles.section}`}>
        <div className={styles.bgGlow} aria-hidden="true" />

        <div className={`container ${styles.layout}`}>
          <aside className={styles.info} aria-label="اطلاعات تماس و دفتر">
            <div className={styles.infoHeader}>
              <span className={styles.eyebrow}>راه‌های ارتباط مستقیم</span>
              <h2>اطلاعات تماس</h2>
              <p className={styles.lead}>
                پیش از مراجعه حضوری یا ارسال مدارک، می‌توانید از راه‌های زیر
                برای هماهنگی زمان جلسه استفاده کنید.
              </p>
            </div>

            <div className={styles.cards}>
              <div className={styles.contactCard}>
                <span className={styles.iconBox} aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div className={styles.cardContent}>
                  <span className={styles.cardLabel}>نشانی دفتر</span>
                  <p className={styles.cardValue}>{site.address}</p>
                </div>
              </div>

              <div className={styles.contactCard}>
                <span className={styles.iconBox} aria-hidden="true">
                  <PhoneCall size={18} />
                </span>
                <div className={styles.cardContent}>
                  <span className={styles.cardLabel}>تلفن تماس</span>
                  <p className={styles.cardValue}>
                    <a href={site.phoneHref} dir="ltr">
                      {site.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className={styles.contactCard}>
                <span className={styles.iconBox} aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div className={styles.cardContent}>
                  <span className={styles.cardLabel}>پست الکترونیک</span>
                  <p className={styles.cardValue}>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </p>
                </div>
              </div>

              <div className={styles.contactCard}>
                <span className={styles.iconBox} aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div className={styles.cardContent}>
                  <span className={styles.cardLabel}>ساعات پاسخگویی</span>
                  <p className={styles.cardValue}>
                    {site.hours.map((hours, index) => (
                      <span key={hours.days}>
                        {hours.days} · {hours.time}
                        {index < site.hours.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.privacyBox}>
              <ShieldCheck
                size={17}
                className={styles.privacyIcon}
                aria-hidden="true"
              />
              <span>
                اطلاعات تماس و شرح پرونده شما صرفاً برای هماهنگی مشاوره و با
                رعایت کامل محرمانگی بررسی می‌شود.
              </span>
            </div>

            <figure className={styles.image}>
              <span className={styles.roomBadge}>
                اتاق مشاوره و بررسی اسناد
              </span>
              <Image
                src="/images/office/law-office-meeting-room.webp"
                alt="تصویر نمایشی از فضای اتاق جلسه و مشاوره"
                fill
                sizes="(max-width: 850px) 100vw, 38vw"
              />
              <figcaption>
                نمایی از فضای پیشنهادی برای گفت‌وگو و مشاوره
              </figcaption>
            </figure>
          </aside>

          <div className={styles.formCol}>
            <ConsultForm />
          </div>
        </div>
      </section>
    </>
  );
}
