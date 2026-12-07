"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Search,
  BookOpen,
  PhoneCall,
} from "lucide-react";
import ArticleThumb from "@/components/common/ArticleThumb";
import PageHero from "@/components/ui/PageHero";
import { posts } from "@/lib/data/blog";
import styles from "./Blog.module.css";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((p) => p.category).filter(Boolean)),
    );
    return ["همه", ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat =
        selectedCategory === "همه" || post.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack =
        `${post.title || ""} ${post.excerpt || ""} ${post.category || ""}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  return (
    <>
      <PageHero
        eyebrow="دانشنامه و یادداشت‌ها"
        title="مقالات حقوقی"
        desc="مطالب آموزشی برای آشنایی با حقوق و فرایندهای قانونی"
        crumbs={[{ href: "/", label: "خانه" }, { label: "مقالات" }]}
        note={`${posts.length.toLocaleString("fa-IR")} مقاله تخصصی`}
      />

      <section className={`section ${styles.section}`}>
        <div className={styles.bgGlow} aria-hidden="true" />

        <div className="container">
          {/* Compact Filter & Search Bar */}
          <div
            className={styles.toolbar}
            role="region"
            aria-label="فیلتر و جست‌وجوی مقالات"
          >
            <div
              className={styles.cats}
              role="tablist"
              aria-label="دسته‌بندی موضوعات"
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`${styles.catBtn} ${active ? styles.catBtnActive : ""}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className={styles.searchBox}>
              <Search
                size={16}
                className={styles.searchIcon}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جست‌وجو در عنوان یا موضوع مقاله…"
                aria-label="جست‌وجو در مقالات"
                className={styles.searchInput}
              />
            </div>
          </div>

          {/* Articles Grid */}
          {filteredPosts.length > 0 ? (
            <div className={styles.grid}>
              {filteredPosts.map((p, i) => (
                <Link
                  className={`card pageCard ${styles.card}`}
                  href={`/blog/${p.slug}`}
                  key={p.slug}
                >
                  <div className={styles.thumbWrap}>
                    <ArticleThumb
                      post={p}
                      variant={i}
                      className={styles.cover}
                      sizes="(max-width: 850px) 50vw, 33vw"
                    />
                    <span className={styles.numBadge} dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className={styles.cardBody}>
                    <div className={styles.cardTop}>
                      <span className="tag">{p.category}</span>
                      <span className={styles.readTag}>
                        <BookOpen size={13} aria-hidden="true" />
                        <span>مطالعه مقاله</span>
                      </span>
                    </div>

                    <h2 className={styles.title}>{p.title}</h2>
                    <p className={styles.excerpt}>{p.excerpt}</p>

                    <div className={styles.meta}>
                      <span className={styles.metaGroup}>
                        <span>
                          <CalendarDays size={13.5} aria-hidden="true" />
                          {p.date}
                        </span>
                        <span>
                          <Clock size={13.5} aria-hidden="true" />
                          {p.readTime}
                        </span>
                      </span>

                      <span className={styles.readMore} aria-hidden="true">
                        <span>ادامه</span>
                        <ArrowLeft size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <p>مقاله‌ای با این عبارت یا دسته‌بندی یافت نشد.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("همه");
                  setQuery("");
                }}
                className="btn btnOutline btnSm"
              >
                نمایش همه مقالات
              </button>
            </div>
          )}

          {/* Compact Bottom Consultation Strip */}
          <div className={styles.bottomCta}>
            <div className={styles.bottomCtaText}>
              <strong>موضوع پرونده شما نیاز به بررسی اختصاصی دارد؟</strong>
              <span>
                مطالب آموزشی راهنمای عمومی هستند؛ برای ارزیابی دقیق وضعیت خود
                درخواست مشاوره ثبت کنید.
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
