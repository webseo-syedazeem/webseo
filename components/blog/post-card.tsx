import Image from "next/image";
import Link from "next/link";

import { ArrowIcon, FeatureIcon } from "@/components/icons/feature-icon";
import type { Post } from "@/lib/data/posts";
import { formatDate } from "@/lib/format";

import styles from "./blog.module.css";

export function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <article className={styles.card}>
      <Link className={styles.cardLink} href={`/blog/${post.slug}`}>
        <span className={styles.cardMedia}>
          {post.coverImage ? (
            <Image
              alt={post.coverAlt || post.title}
              fill
              loading={priority ? "eager" : "lazy"}
              sizes="(max-width: 47.999rem) 100vw, (max-width: 63.999rem) 50vw, 33vw"
              src={post.coverImage}
              unoptimized
            />
          ) : (
            <span className={styles.cardPlaceholder}>
              <FeatureIcon name="file" />
            </span>
          )}
          {post.category ? <span className={styles.cardCategory}>{post.category}</span> : null}
        </span>
        <span className={styles.cardBody}>
          <span className={styles.cardMeta}>
            {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : null}
            <span aria-hidden="true">•</span>
            <span>{post.readingMinutes} min read</span>
          </span>
          <h3 className={styles.cardTitle}>{post.title}</h3>
          {post.excerpt ? <span className={styles.cardExcerpt}>{post.excerpt}</span> : null}
          <span className={styles.readMore}>
            Read Article
            <ArrowIcon />
          </span>
        </span>
      </Link>
    </article>
  );
}
