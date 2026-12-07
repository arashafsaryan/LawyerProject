import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  ListOrdered,
  Quote,
  Info,
  PhoneCall,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { posts } from "@/lib/data/blog";
import ArticleThumb from "@/components/common/ArticleThumb";
import styles from "./ArticleDetail.module.css";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

function normalizeHeading(value) {
  return value
    .normalize("NFKC")
    .replace(/[؟?،,:؛.!]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getTocEntries(post) {
  if (!Array.isArray(post.toc) || post.toc.length === 0) return [];

  return post.toc
    .map((label, index) => {
      const matchedIndex = post.body?.findIndex(
        (section) =>
          normalizeHeading(section.heading) === normalizeHeading(label),
      );
      const sectionIndex = matchedIndex >= 0 ? matchedIndex : index;

      return {
        label,
        id: `article-section-${sectionIndex + 1}`,
        exists: Boolean(post.body?.[sectionIndex]),
      };
    })
    .filter((entry) => entry.exists);
}

export function generateMetadata({ params }) {
  const post = posts.find((item) => item.slug === params.slug);
  if (!post) {
    return {
      title: "مقاله یافت نشد | دکتر محمد رضایی",
      description: "مقاله حقوقی موردنظر در این صفحه در دسترس نیست.",
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;

  return {
    title: `${title} | دکتر محمد رضایی`,
    description,
    keywords: [post.category, post.title],
    openGraph: {
      title,
      description,
      type: "article",
    },
  };
}

export default function Article({ params }) {
  const post = posts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  const tocEntries = getTocEntries(post);
  const sectionsCount = Array.isArray(post.body) ? post.body.length : 0;

  return (
    <>
      <PageHero
        eyebrow={post.category || "مقاله حقوقی"}
        title={post.title}
        desc={`${post.category} · ${post.date} · ${post.readTime}`}
        crumbs={[
          { href: "/", label: "خانه" },
          { href: "/blog", label: "مقالات" },
          { label: post.title },
        ]}
        note={post.readTime || "مطالعه تخصصی"}
      />

      <article className={`section ${styles.detailSection}`}>
        <div className={styles.bgGlow} aria-hidden="true" />

        <div className={`container detailContent ${styles.articleContent}`}>
          {/* Top Reader Meta Strip */}
          <div className={styles.readerBar}>
            <div className={styles.readerMeta}>
              {post.category && <span className="tag">{post.category}</span>}
              {post.date && (
                <span>
                  <CalendarDays size={14} aria-hidden="true" />
                  {post.date}
                </span>
              )}
              {post.readTime && (
                <span>
                  <Clock size={14} aria-hidden="true" />
                  {post.readTime}
                </span>
              )}
            </div>

            <Link href="/blog" className={styles.backLink}>
              <ArrowRight size={15} aria-hidden="true" />
              <span>همه مقالات</span>
            </Link>
          </div>

          {/* Cover Image */}
          <div className={styles.detailCoverWrap}>
            <ArticleThumb
              post={post}
              className={styles.detailCover}
              sizes="(max-width: 700px) 100vw, 80vw"
            />
          </div>

          {/* Lead Excerpt */}
          {post.excerpt && (
            <div className={styles.excerptBox}>
              <span className={styles.excerptLabel}>چکیده مطلب</span>
              <p className={styles.excerptDetails}>{post.excerpt}</p>
            </div>
          )}

          {/* Table of Contents */}
          {tocEntries.length > 0 && (
            <nav className={styles.tableOfContents} aria-label="فهرست مطالب">
              <div className={styles.tocHeader}>
                <span className={styles.tocIcon} aria-hidden="true">
                  <ListOrdered size={17} />
                </span>
                <h2>فهرست مطالب</h2>
                {sectionsCount > 0 && (
                  <span className={styles.tocCount}>
                    {sectionsCount.toLocaleString("fa-IR")} بخش
                  </span>
                )}
              </div>

              <ol className={styles.tocList}>
                {tocEntries.map((entry, index) => (
                  <li key={`${entry.id}-${index}`}>
                    <a href={`#${entry.id}`}>
                      <span className={styles.tocNum} dir="ltr">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{entry.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Main Article Sections */}
          <div className={styles.articleBody}>
            {post.body?.map((section, index) => (
              <section
                key={`${index}-${section.heading}`}
                className={styles.bodySection}
              >
                <div className={styles.sectionHead}>
                  <span className={styles.sectionIndex} dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 id={`article-section-${index + 1}`}>{section.heading}</h2>
                </div>
                <p>{section.text}</p>
              </section>
            ))}
          </div>

          {/* Highlighted Quote */}
          {post.quote && (
            <blockquote className={styles.quote}>
              <span className={styles.calloutBadge}>
                <Quote size={15} aria-hidden="true" />
                <span>نکته کلیدی</span>
              </span>
              <p>{post.quote}</p>
            </blockquote>
          )}

          {/* Legal Note */}
          {post.note && (
            <aside className={styles.note} aria-label="یادداشت تکمیلی">
              <span className={styles.calloutBadge}>
                <Info size={15} aria-hidden="true" />
                <span>یادداشت حقوقی</span>
              </span>
              <p>{post.note}</p>
            </aside>
          )}

          {/* Bottom Consultation & Navigation Card */}
          <div className={styles.detailFooterCta}>
            <div className={styles.detailFooterText}>
              <strong>
                نیاز به راهنمایی متناسب با شرایط پرونده خود دارید؟
              </strong>
              <span>
                برای بررسی دقیق مدارک و دریافت مشاوره تخصصی با دفتر تماس بگیرید.
              </span>
            </div>

            <div className={styles.detailFooterActions}>
              <Link className="btn btnGold" href="/contact">
                <PhoneCall size={17} aria-hidden="true" />
                <span>طرح پرسش حقوقی</span>
              </Link>
              <Link className="btn btnOutline" href="/blog">
                <span>بازگشت به مقالات</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
