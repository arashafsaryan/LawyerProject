import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, BookOpen } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { posts } from "@/lib/data/blog";
import ArticleThumb from "@/components/common/ArticleThumb";
import styles from "./LatestArticles.module.css";

export default function LatestArticles() {
  const latest = posts.slice(0, 3);

  return (
    <section className={`section ${styles.section}`}>
      <div className={styles.topGlow} aria-hidden="true" />

      <div className="container">
        <SectionHead
          center
          eyebrow="مقالات حقوقی"
          title="دانش حقوقی، به زبان ساده"
          desc="نگاهی کاربردی به موضوعات روز حقوقی؛ نوشته‌هایی برای آشنایی شهروندان و کسب‌وکارها با مفاهیم و فرایندهای قانونی."
        />

        <div className={styles.grid}>
          {latest.map((post, i) => (
            <Reveal
              key={post.slug}
              delay={i * 0.08}
              className={styles.revealItem}
            >
              <Link href={`/blog/${post.slug}`} className={styles.card}>
                <div className={styles.thumbBox}>
                  <ArticleThumb
                    post={post}
                    variant={i}
                    sizes="(max-width: 1000px) 50vw, 30vw"
                    className={styles.thumb}
                  />
                  <span className={styles.articleIndex} dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardTop}>
                    <span className="tag">{post.category}</span>
                    <span className={styles.readHint}>
                      <BookOpen size={13} aria-hidden="true" />
                      <span>یادداشت حقوقی</span>
                    </span>
                  </div>

                  <h3 className={styles.title}>{post.title}</h3>
                  <p className={styles.excerpt}>{post.excerpt}</p>

                  <div className={styles.meta}>
                    <span>
                      <CalendarDays size={14} aria-hidden="true" />
                      {post.date}
                    </span>
                    <span>
                      <Clock size={14} aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className={styles.moreBar}>
            <div className={styles.moreInfo}>
              <BookOpen
                size={17}
                className={styles.moreIcon}
                aria-hidden="true"
              />
              <span>
                برای خواندن تحلیل‌های بیشتر و راهنمای مسائل حقوقی، آرشیو کامل
                مقالات را بررسی کنید.
              </span>
            </div>

            <Link href="/blog" className="btn btnDark btnSm">
              <span>همه مقالات</span>
              <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
