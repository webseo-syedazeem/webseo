import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import styles from "@/components/blog/blog.module.css";
import { PostCard } from "@/components/blog/post-card";
import { ArrowIcon, FeatureIcon } from "@/components/icons/feature-icon";
import { JsonLd, breadcrumbJsonLd } from "@/components/sections/json-ld";
import { PageSkeleton } from "@/components/sections/page-skeleton";
import { Section, SectionHeader } from "@/components/sections/section";
import { buttonStyles, Container } from "@/components/ui";
import { absoluteUrl, siteConfig } from "@/config/site";
import { formatDate } from "@/lib/format";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/data/posts";
import { buildMetadata } from "@/lib/data/seo";
import { markdownToText, renderMarkdown } from "@/lib/markdown";

/*
 * Serve only complete, prerendered pages. A slug that was not built ahead of
 * time is rendered once before the response is sent, so an unknown slug gets
 * a real HTTP 404 instead of a 200 placeholder that fills in later.
 */
export const ensureStatic = "navigation";

/** Placeholder so the route builds before the first post exists. */
const PLACEHOLDER_SLUG = "__no-posts-yet__";

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.length > 0
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };

  return buildMetadata({
    path: `/blog/${post.slug}`,
    type: "article",
    image: post.coverImage || undefined,
    publishedTime: post.publishedAt ?? undefined,
    modifiedTime: post.updatedAt,
    override: {
      title: post.seo.title || post.title,
      description: post.seo.description || post.excerpt || markdownToText(post.content),
      keywords: post.seo.keywords.length > 0 ? post.seo.keywords : post.tags,
      canonical: post.seo.canonical,
      noIndex: post.seo.noIndex,
      ogImage: post.coverImage,
    },
  });
}

async function Article({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  const { html, headings } = renderMarkdown(post.content);
  const related = (await getPublishedPosts())
    .filter((item) => item.id !== post.id)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);
  const path = `/blog/${post.slug}`;
  const crumbs = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Blog" },
    { href: path, label: post.title },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.seo.description || post.excerpt,
          image: post.coverImage ? [absoluteUrl(post.coverImage)] : undefined,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { "@type": post.author ? "Person" : "Organization", name: post.author || siteConfig.name },
          publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
          mainEntityOfPage: absoluteUrl(path),
          keywords: post.tags.join(", "),
        }}
      />

      <header className={`${styles.postHeader} theme-dark`}>
        <Container size="lg">
          <nav aria-label="Breadcrumb">
            <ol className={styles.breadcrumbs}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li aria-current="page">{post.category || "Article"}</li>
            </ol>
          </nav>
          {post.category ? <span className={styles.postCategory}>{post.category}</span> : null}
          <h1 className={styles.postTitle}>{post.title}</h1>
          {post.excerpt ? <p className={styles.postExcerpt}>{post.excerpt}</p> : null}
          <div className={styles.postMeta}>
            {post.author ? (
              <span>
                <FeatureIcon name="users" />
                {post.author}
              </span>
            ) : null}
            {post.publishedAt ? (
              <span>
                <FeatureIcon name="calendar" />
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              </span>
            ) : null}
            <span>
              <FeatureIcon name="book" />
              {post.readingMinutes} min read
            </span>
          </div>
        </Container>
      </header>

      <div className="theme-light">
        <Container size="lg">
          {post.coverImage ? (
            <div className={styles.cover}>
              <Image alt={post.coverAlt || post.title} fill priority sizes="(max-width: 75rem) 100vw, 72rem" src={post.coverImage} unoptimized />
            </div>
          ) : null}

          <div className={styles.postLayout}>
            <article className={styles.postBody}>
              <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
              {post.tags.length > 0 ? (
                <ul aria-label="Tags" className={styles.tags}>
                  {post.tags.map((tag) => (
                    <li key={tag}>#{tag}</li>
                  ))}
                </ul>
              ) : null}
            </article>

            <aside className={styles.sidebar}>
              {headings.length > 1 ? (
                <nav aria-labelledby="toc-heading" className={styles.sideCard}>
                  <h2 className={styles.sideHeading} id="toc-heading">
                    On this page
                  </h2>
                  <ol className={styles.toc}>
                    {headings.map((heading) => (
                      <li className={heading.level === 3 ? styles.tocSub : undefined} key={heading.id}>
                        <a href={`#${heading.id}`}>{heading.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              ) : null}
              <div className={`${styles.sideCta} theme-dark`}>
                <h2 className={styles.sideHeading}>Have a project in mind?</h2>
                <p>Get a free consultation and quote from our team.</p>
                <Link className={buttonStyles()} href="/contact#quote">
                  Get a Free Quote
                  <ArrowIcon />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </div>

      {related.length > 0 ? (
        <Section labelledBy="related-heading" tone="muted">
          <SectionHeader eyebrow="Keep Reading" id="related-heading" title="Related Articles" />
          <ul className={styles.grid}>
            {related.map((item) => (
              <li key={item.id}>
                <PostCard post={item} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <main>
      <Suspense fallback={<PageSkeleton />}>
        <Article params={params} />
      </Suspense>
    </main>
  );
}
