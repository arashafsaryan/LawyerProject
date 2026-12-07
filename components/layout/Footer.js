import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpLeft,
  Scale,
  Sparkles,
} from "lucide-react";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/data/site";
import { navLinks } from "@/lib/data/navigation";
import { practiceAreas } from "@/lib/data/services";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topShimmerLine} aria-hidden="true" />

      <div className={`container ${styles.wrapper}`}>
        {/* Top Consultation Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaContent}>
            <span className={styles.ctaBadge}>
              <Sparkles size={13} strokeWidth={2.2} />
              <span>ارزیابی اولیه پرونده و مشاوره تخصصی</span>
            </span>
            <h3 className={styles.ctaTitle}>
              نیاز به بررسی دقیق و حرفه‌ای پرونده حقوقی خود دارید؟
            </h3>
            <p className={styles.ctaDesc}>
              همین حالا جلسه مشاوره حضوری یا تلفنی خود را هماهنگ کنید تا مسیر
              قانونی پرونده شما با دقت بررسی شود.
            </p>
          </div>

          <div className={styles.ctaActions}>
            <a href={site.phoneHref} className={styles.secondaryCta}>
              <Phone size={16} strokeWidth={2.2} />
              <span dir="ltr">{site.phone}</span>
            </a>

            <Link href="/contact" className={styles.primaryCta}>
              <span>درخواست مشاوره حقوقی</span>
              <ArrowUpLeft
                size={17}
                strokeWidth={2.4}
                className={styles.ctaArrow}
              />
            </Link>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className={styles.grid}>
          {/* Brand & Bio Column */}
          <div className={styles.brandCol}>
            <Link
              href="/"
              className={styles.brand}
              aria-label={`${site.name} - صفحه اصلی`}
            >
              <div className={styles.logoFrame}>
                <Image
                  src="/images/brand/law-firm-logo.webp"
                  alt={site.name}
                  width={180}
                  height={64}
                  className={styles.brandLogo}
                />
              </div>
              <div className={styles.brandMeta}>
                <strong>{site.name}</strong>
                <small>
                  <Scale size={12} strokeWidth={2.2} aria-hidden="true" />
                  <span>{site.title}</span>
                </small>
              </div>
            </Link>

            <p className={styles.about}>
              همراه شما برای شناخت گزینه‌های حقوقی و مسیرهای قابل بررسی در
              موضوعات حقوقی، کیفری، خانواده و تجاری.
            </p>

            <div className={styles.socials}>
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className={styles.socialBtn}
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <nav className={styles.col} aria-label="دسترسی سریع">
            <h4 className={styles.colTitle}>دسترسی سریع</h4>
            <ul className={styles.linkList}>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.navLink}>
                    <span className={styles.linkDot} aria-hidden="true" />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Practice Areas */}
          <nav className={styles.col} aria-label="حوزه‌های وکالت">
            <h4 className={styles.colTitle}>حوزه‌های وکالت</h4>
            <ul className={styles.linkList}>
              {practiceAreas.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/services/${p.slug}`} className={styles.navLink}>
                    <span className={styles.linkDot} aria-hidden="true" />
                    <span>{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>اطلاعات تماس</h4>
            <ul className={styles.contact}>
              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <MapPin size={16} />
                </span>
                <span>{site.address}</span>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Phone size={16} />
                </span>
                <span className={styles.phoneGroup}>
                  <a href={site.phoneHref} dir="ltr">
                    {site.phone}
                  </a>
                  <span className={styles.sep}>|</span>
                  <a href={site.mobileHref} dir="ltr">
                    {site.mobile}
                  </a>
                </span>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.contactIcon}>
                  <Mail size={16} />
                </span>
                <a href={`mailto:${site.email}`} dir="ltr">
                  {site.email}
                </a>
              </li>

              {site.hours.map((hours) => (
                <li className={styles.contactItem} key={hours.days}>
                  <span className={styles.contactIcon}>
                    <Clock size={16} />
                  </span>
                  <span>{hours.days}، {hours.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>© ۱۴۰۳ تمامی حقوق برای {site.name} محفوظ است.</p>
          <p className={styles.sampleNote}>
            این وب‌سایت یک نمونه طراحی است و اطلاعات موجود صرفاً جنبه نمایشی
            دارد.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }) {
  return <Icon name={name} size={17} />;
}
