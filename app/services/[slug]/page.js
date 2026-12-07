import { notFound } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Info,
  PhoneCall,
  ArrowLeft,
  CalendarDays,
  Clock,
  HelpCircle,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ServiceImage, { serviceImage } from "@/components/common/ServiceImage";
import ArticleThumb from "@/components/common/ArticleThumb";
import Icon from "@/components/ui/Icon";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { practiceAreas } from "@/lib/data/services";
import { posts } from "@/lib/data/blog";
import styles from "./ServiceDetail.module.css";

export function generateStaticParams() {
  return practiceAreas.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }) {
  const service = practiceAreas.find((item) => item.slug === params.slug);
  if (!service) {
    return {
      title: "صفحه یافت نشد | دکتر محمد رضایی",
      description: "صفحه خدمات حقوقی موردنظر در دسترس نیست.",
    };
  }

  const description =
    [
      service.seoDescription,
      service.shortDescription,
      service.intro,
      service.short,
    ].find((text) => typeof text === "string" && text.trim()) ||
    "اطلاعات این حوزه خدمات حقوقی در دسترس است.";

  return {
    title: service.seoTitle || service.title,
    description,
    keywords: [service.title],
  };
}

function resolveRelatedServices(service) {
  if (!Array.isArray(service.relatedServices)) return [];

  return service.relatedServices
    .filter((slug) => slug !== service.slug)
    .map((slug) => practiceAreas.find((item) => item.slug === slug))
    .filter(Boolean);
}

function resolveRelatedArticles(service) {
  if (!Array.isArray(service.relatedArticles)) return [];

  return service.relatedArticles
    .map((slug) => posts.find((item) => item.slug === slug))
    .filter(Boolean);
}

function RelatedServices({ services }) {
  if (services.length === 0) return null;

  return (
    <section
      className={`section ${styles.relatedSection}`}
      aria-labelledby="related-services-title"
    >
      <div className="container">
        <div className={styles.sectionHeaderRow}>
          <div>
            <span className={styles.sectionEyebrow}>حوزه‌های تکمیلی</span>
            <h2 className={styles.relatedHeading} id="related-services-title">
              خدمات مرتبط
            </h2>
          </div>
          <Link href="/services" className={styles.viewAllLink}>
            <span>همه خدمات</span>
            <ArrowLeft size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.relatedGrid}>
          {services.map((service, idx) => {
            const hasImg = Boolean(serviceImage(service.slug));
            return (
              <Link
                className={`card ${styles.relatedCard}`}
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <div className={styles.relatedCardTop}>
                  <span className={styles.miniIndex} dir="ltr">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {!hasImg && (
                    <span className={styles.fallbackMark} aria-hidden="true">
                      <Icon name={service.icon} size={20} />
                    </span>
                  )}
                </div>

                {hasImg && (
                  <div className={styles.relatedMediaWrap}>
                    <ServiceImage slug={service.slug} />
                  </div>
                )}

                <h3>{service.title}</h3>
                <p>{service.shortDescription || service.short}</p>
                <span className={styles.relatedLinkText}>
                  <span>مشاهده خدمات</span>
                  <ArrowLeft size={14} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function RelatedArticles({ articles }) {
  if (articles.length === 0) return null;

  return (
    <section
      className={`section ${styles.relatedArticlesSection}`}
      aria-labelledby="related-articles-title"
    >
      <div className="container">
        <div className={styles.sectionHeaderRow}>
          <div>
            <span className={styles.sectionEyebrow}>مطالب آموزشی</span>
            <h2 className={styles.relatedHeading} id="related-articles-title">
              مقالات مرتبط
            </h2>
          </div>
          <Link href="/blog" className={styles.viewAllLink}>
            <span>همه مقالات</span>
            <ArrowLeft size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.relatedGrid}>
          {articles.map((article, index) => (
            <Link
              className={`card ${styles.relatedArticleCard}`}
              href={`/blog/${article.slug}`}
              key={article.slug}
            >
              <ArticleThumb
                post={article}
                variant={index}
                className={styles.relatedArticleMedia}
              />
              <div className={styles.relatedArticleBody}>
                <span className="tag">{article.category}</span>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <small className={styles.articleMeta}>
                  <span>
                    <CalendarDays size={13} aria-hidden="true" />
                    {article.date}
                  </span>
                  <span>
                    <Clock size={13} aria-hidden="true" />
                    {article.readTime}
                  </span>
                </small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetail({ params }) {
  const service = practiceAreas.find((item) => item.slug === params.slug);
  if (!service) notFound();

  const relatedServices = resolveRelatedServices(service);
  const relatedArticles = resolveRelatedArticles(service);

  return (
    <>
      <PageHero
        eyebrow="جزئیات حوزه حقوقی"
        title={service.title}
        desc={service.shortDescription || service.intro || service.short}
        crumbs={[
          { href: "/", label: "خانه" },
          { href: "/services", label: "خدمات" },
          { label: service.title },
        ]}
        note="بررسی مستند و محرمانه"
      />

      <section className={`section ${styles.detailSection}`}>
        <div className={styles.bgGlow} aria-hidden="true" />

        <div className={`container detailContent ${styles.articleWrap}`}>
          {/* Top Cover & Overview */}
          <div className={styles.heroMediaWrap}>
            <ServiceImage slug={service.slug} variant="detail" />
          </div>

          {service.overview && (
            <div className={styles.overviewCard}>
              <span className={styles.overviewLabel}>مرور کلی حوزه</span>
              <p className={styles.serviceOverview}>{service.overview}</p>
            </div>
          )}

          {/* Situations, Stages & Documents Blocks */}
          <div className={styles.blocksStack}>
            {Array.isArray(service.situations) &&
              service.situations.length > 0 && (
                <div className={styles.infoBlock}>
                  <div className={styles.blockHead}>
                    <span className={styles.blockIcon} aria-hidden="true">
                      <CheckCircle2 size={18} />
                    </span>
                    <h2>موارد قابل پیگیری</h2>
                    <span className={styles.countChip}>
                      {service.situations.length.toLocaleString("fa-IR")} مورد
                    </span>
                  </div>

                  <ul className={styles.bulletList}>
                    {service.situations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

            {Array.isArray(service.stages) && service.stages.length > 0 && (
              <div className={styles.infoBlock}>
                <div className={styles.blockHead}>
                  <span className={styles.blockIcon} aria-hidden="true">
                    <ClipboardList size={18} />
                  </span>
                  <h2>مراحل رسیدگی</h2>
                  <span className={styles.countChip}>
                    {service.stages.length.toLocaleString("fa-IR")} گام
                  </span>
                </div>

                <ol className={styles.stepList}>
                  {service.stages.map((item, idx) => (
                    <li key={item}>
                      <span className={styles.stepNum} dir="ltr">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {Array.isArray(service.requiredDocuments) &&
              service.requiredDocuments.length > 0 && (
                <div className={styles.infoBlock}>
                  <div className={styles.blockHead}>
                    <span className={styles.blockIcon} aria-hidden="true">
                      <FileCheck2 size={18} />
                    </span>
                    <h2>مدارک مورد نیاز</h2>
                    <span className={styles.countChip}>
                      {service.requiredDocuments.length.toLocaleString("fa-IR")}{" "}
                      سند
                    </span>
                  </div>

                  <ul className={styles.bulletList}>
                    {service.requiredDocuments.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {service.documentNote && (
                    <aside
                      className={styles.documentNote}
                      aria-label="توضیح تکمیلی درباره مدارک"
                    >
                      <Info size={16} aria-hidden="true" />
                      <span>{service.documentNote}</span>
                    </aside>
                  )}
                </div>
              )}
          </div>

          {/* Primary Consultation CTA Box */}
          <div className={styles.ctaBox}>
            <div className={styles.ctaText}>
              <strong>
                نیاز به ارزیابی اولیه در حوزه {service.title} دارید؟
              </strong>
              <span>
                برای هماهنگی جلسه مشاوره و بررسی شرایط و مدارک پرونده خود اقدام
                کنید.
              </span>
            </div>

            <Link className="btn btnGold" href="/contact">
              <PhoneCall size={17} aria-hidden="true" />
              <span>درخواست مشاوره</span>
            </Link>
          </div>
        </div>
      </section>

      {Array.isArray(service.faqs) && service.faqs.length > 0 && (
        <section
          className={`section ${styles.faqSection}`}
          aria-labelledby="service-faq-title"
        >
          <div className="container">
            <div className={styles.sectionHeaderRow}>
              <div>
                <span className={styles.sectionEyebrow}>
                  <HelpCircle size={13} aria-hidden="true" />
                  <span>پاسخ به ابهام‌های رایج</span>
                </span>
                <h2 className={styles.relatedHeading} id="service-faq-title">
                  {String.fromCodePoint(
                    0x067e,
                    0x0631,
                    0x0633,
                    0x0634,
                    0x200c,
                    0x0647,
                    0x0627,
                    0x06cc,
                    0x0645,
                    0x062a,
                    0x062f,
                    0x0627,
                    0x0648,
                    0x0644,
                  )}
                </h2>
              </div>
            </div>
            <FaqAccordion items={service.faqs} />
          </div>
        </section>
      )}

      <RelatedServices services={relatedServices} />
      <RelatedArticles articles={relatedArticles} />
    </>
  );
}
