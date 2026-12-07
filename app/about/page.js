import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  PhoneCall,
  ShieldCheck,
  FileSearch,
  Scale,
  Clock3,
  BookOpen,
  Compass,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { site } from "@/lib/data/site";
import { practiceAreas } from "@/lib/data/services";
import styles from "./About.module.css";

const pillars = [
  {
    num: "01",
    icon: FileSearch,
    title: "بررسی دقیق اسناد و مدارک",
    desc: "پیش از پیشنهاد هر راهبرد حقوقی یا طرح دعوا، مستندات، قراردادها و سوابق پرونده با دقت ارزیابی می‌شوند.",
  },
  {
    num: "02",
    icon: Scale,
    title: "شفافیت در مسیر و هزینه‌ها",
    desc: "احتمالات حقوقی، مراحل رسیدگی و چارچوب همکاری به زبان روشن و بدون ابهام برای موکل توضیح داده می‌شود.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "رازداری و صیانت از اطلاعات",
    desc: "تمام گفت‌وگوها، اسناد و جزئیات پرونده‌ها با رعایت کامل اصول حرفه‌ای و محرمانگی نگهداری می‌شوند.",
  },
  {
    num: "04",
    icon: Clock3,
    title: "پیگیری منظم و مسئولانه",
    desc: "روند پرونده از نخستین جلسه تا مرحله اجرا به‌صورت مستمر دنبال می‌شود و موکل در جریان گام‌های بعدی قرار می‌گیرد.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="رزومه و رویکرد حرفه‌ای"
        title="درباره وکیل"
        desc="رویکرد حرفه‌ای بر پایه بررسی دقیق اسناد، شفافیت در مشاوره و پیگیری منظم است."
        crumbs={[{ href: "/", label: "خانه" }, { label: "درباره من" }]}
      />

      {/* 1. Editorial Bio & Portrait */}
      <section className={`section ${styles.bioSection}`}>
        <div className={`container ${styles.editorial}`}>
          <Reveal className={styles.portraitCol}>
            <div className={styles.portraitStage}>
              <div className={styles.archFrame} aria-hidden="true" />
              <div className={styles.portraitGlow} aria-hidden="true" />

              <div className={styles.portraitFrame}>
                <Image
                  src="/images/lawyer/lawyer-portrait-transparent.webp"
                  alt={`پرتره حرفه‌ای ${site.name}`}
                  fill
                  sizes="(max-width: 760px) 90vw, 420px"
                  priority
                  className={styles.portraitImg}
                />
              </div>

              <div className={styles.portraitPlaque}>
                <strong>{site.name}</strong>
                <span>{site.title}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className={styles.copyCol}>
            <div className={styles.copy}>
              <div className={styles.copyTop}>
                <span className="tag">رویکرد حرفه‌ای</span>
                <span className={styles.badgeLine}>
                  <Compass size={14} aria-hidden="true" />
                  <span>تحلیل حقوقی و راهبرد پرونده</span>
                </span>
              </div>

              <h2>{site.name}</h2>

              <p className={styles.leadPara}>
                این وب‌سایت نمونه‌ای نمایشی برای معرفی خدمات حقوقی است. اطلاعات
                سوابق و دستاوردها باید پیش از انتشار با اطلاعات تأییدشده جایگزین
                شوند. در هر پرونده، راهکار پس از بررسی مدارک و شرایط اختصاصی
                پیشنهاد می‌شود.
              </p>

              <p className={styles.subPara}>
                هدف اصلی در هر مرحله، تبدیل ابهام‌های حقوقی به تصمیم‌های سنجیده،
                مستند و قابل اجراست؛ چه در تنظیم و بررسی قراردادها و چه در
                پیگیری دعاوی و اختلافات.
              </p>

              <div className={styles.highlights}>
                <div className={styles.highlightItem}>
                  <strong>بررسی مستند</strong>
                  <span>ارزیابی دقیق اسناد قبل از اقدام</span>
                </div>
                <div className={styles.highlightItem}>
                  <strong>رویکرد سفارشی</strong>
                  <span>راهکار متناسب با شرایط هر پرونده</span>
                </div>
                <div className={styles.highlightItem}>
                  <strong>ارتباط شفاف</strong>
                  <span>گزارش روشن از روند و گام‌ها</span>
                </div>
              </div>

              <div className={styles.actions}>
                <Link href="/contact" className="btn btnGold">
                  <PhoneCall size={17} aria-hidden="true" />
                  <span>هماهنگی مشاوره</span>
                </Link>
                <Link href="/services" className="btn btnOutline">
                  <span>مشاهده خدمات حقوقی</span>
                  <ArrowLeft size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Core Practice Pillars */}
      <section className={`section ${styles.pillarsSection}`}>
        <div className="container">
          <SectionHead
            center
            eyebrow="اصول همکاری"
            title="چارچوب کار در هر پرونده"
            desc="کیفیت دفاع و مشاوره حقوقی به نظم در تحلیل، صداقت در ارزیابی و دقت در پیگیری وابسته است."
          />

          <div className={styles.pillarsGrid}>
            {pillars.map((item, i) => {
              const IconComp = item.icon;
              return (
                <Reveal
                  key={item.num}
                  delay={i * 0.06}
                  className={styles.revealFull}
                >
                  <article className={styles.pillarCard}>
                    <div className={styles.pillarTop}>
                      <span className={styles.iconBox} aria-hidden="true">
                        <IconComp size={20} />
                      </span>
                      <span className={styles.pillarNum} dir="ltr">
                        {item.num}
                      </span>
                    </div>
                    <h3 className={styles.pillarTitle}>{item.title}</h3>
                    <p className={styles.pillarDesc}>{item.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Practice Areas */}
      <section className={`section ${styles.areasSection}`}>
        <div className="container">
          <SectionHead
            center
            eyebrow="تخصص‌ها و دعاوی"
            title="حوزه‌های فعالیت"
            desc="برای آشنایی با جزئیات خدمات و مسیر پیگیری در هر حوزه، موضوع مورد نظر خود را انتخاب کنید."
          />

          <div className={styles.areasGrid}>
            {practiceAreas.map((area, i) => (
              <Reveal
                key={area.slug}
                delay={i * 0.05}
                className={styles.revealFull}
              >
                <Link
                  href={`/services/${area.slug}`}
                  className={styles.areaCard}
                >
                  <div className={styles.areaHead}>
                    <span className={styles.areaIndex} dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.areaArrow} aria-hidden="true">
                      <ArrowLeft size={16} />
                    </span>
                  </div>

                  <h3 className={styles.areaTitle}>{area.title}</h3>
                  {area.summary && (
                    <p className={styles.areaSummary}>{area.summary}</p>
                  )}
                  <span className={styles.areaLinkText}>
                    مشاهده جزئیات حوزه
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Legal Library & Closing CTA */}
      <section className={`section ${styles.librarySection}`}>
        <div className="container">
          <Reveal>
            <figure className={styles.office}>
              <span className={styles.officeBadge}>
                <BookOpen size={14} aria-hidden="true" />
                <span>منابع حقوقی و پژوهش پرونده</span>
              </span>
              <Image
                src="/images/office/legal-library-details.webp"
                alt="جزئیات نمایشی کتابخانه و منابع حقوقی"
                fill
                sizes="(max-width: 760px) 100vw, 1140px"
                className={styles.officeImg}
              />
              <figcaption className={styles.officeCaption}>
                <div>
                  <strong>فضای مطالعه، تطبیق رویه و بررسی اسناد</strong>
                  <span>نمایی از فضای مطالعه و بررسی موضوعات حقوقی</span>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.1}>
            <div className={styles.ctaBanner}>
              <div className={styles.ctaContent}>
                <span className={styles.ctaEyebrow}>گام بعدی</span>
                <h3>برای ارزیابی اولیه موضوع خود آماده هستید؟</h3>
                <p>
                  با ثبت درخواست مشاوره یا تماس با دفتر، زمان مناسب برای گفت‌وگو
                  و بررسی مدارک هماهنگ می‌شود.
                </p>
              </div>

              <div className={styles.ctaActions}>
                <Link href="/contact" className="btn btnGold">
                  <PhoneCall size={17} aria-hidden="true" />
                  <span>درخواست مشاوره</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
