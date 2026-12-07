import Image from "next/image";
import styles from "./ArticleThumb.module.css";

const imagesBySlug = {
  "naghsh-e-shahadat-dar-sanad": "/images/blog/article-featured-cover.webp",
  "chekh-cheh-mohemmiat-darad": "/images/blog/article-contracts.webp",
  "qarardad-tamin-va-tazminat": "/images/blog/article-contracts.webp",
  "divan-edalat-edari-rahnema": "/images/blog/article-legal-guide.webp",
  "tarh-tavafi-shart-hayeh-sahih": "/images/blog/article-family-law.webp",
  "molki-sabet-barresi-ghabl-az-moamele": "/images/blog/article-real-estate-law.webp",
};

export function articleImage(post) {
  if (!post) return null;
  return imagesBySlug[post.slug] || null;
}

export default function ArticleThumb({
  post,
  variant = 0,
  sizes = "(max-width: 700px) 100vw, 33vw",
  className = "",
}) {
  const src = articleImage(post);
  if (src)
    return (
      <div className={`${styles.thumb} ${className}`}>
        <Image
          src={src}
          alt={`تصویر مقاله: ${post.title}`}
          fill
          sizes={sizes}
          style={{ objectFit: "cover" }}
        />
      </div>
    );
  const colors = [styles.teal, styles.blue, styles.brown];
  return (
    <div
      className={`${styles.thumb} ${colors[((variant % 3) + 3) % 3]} ${className}`}
      aria-hidden="true"
    >
      <span className={styles.ring} />
      <span className={styles.mark}>ق</span>
    </div>
  );
}
