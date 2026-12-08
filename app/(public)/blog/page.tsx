import { Suspense } from "react";

import styles from "@/components/blog/blog.module.css";
import { PostCard } from "@/components/blog/post-card";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { JsonLd, webPageJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeader } from "@/components/sections/section";
import { pageHeroImages } from "@/config/images";
import { getPublishedPosts } from "@/lib/data/posts";
import { buildMetadata } from "@/lib/data/seo";

export function generateMetadata() {
  return buildMetadata({ path: "/blog" });
}

async function PostList() {
  const posts = await getPublishedPosts();

  if (posts.length === 0) {
    return (
      <div className={styles.empty}>
        <FeatureIcon name="file" />
        <h3>New articles are on the way</h3>
        <p>We&apos;re preparing guides and insights on web, software and AI. Check back soon.</p>
      </div>
    );
  }

  return (
    <ul className={styles.grid}>
      {posts.map((post, index) => (
        <li key={post.id}>
          <PostCard post={post} priority={index < 3} />
        </li>
      ))}
    </ul>
  );
}

export default function BlogPage() {
  return (
    <main>
      <JsonLd data={webPageJsonLd("Blog", "/blog")} />
      <PageHero
        accent="Blog"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/blog", label: "Blog" },
        ]}
        description="Practical guides and insights on websites, software, mobile apps, SEO and AI — written for business owners and teams."
        highlights={[
          { icon: "book", label: "Guides & Tips" },
          { icon: "search", label: "SEO Insights" },
          { icon: "sparkles", label: "AI & Tech Trends" },
        ]}
        image={pageHeroImages.blog}
        title="Insights &"
      />

      <Section labelledBy="posts-heading" tone="muted">
        <SectionHeader
          description="Fresh ideas and lessons from the projects we build."
          divider
          eyebrow="Latest Articles"
          id="posts-heading"
          title="From Our Blog"
        />
        <Suspense fallback={null}>
          <PostList />
        </Suspense>
      </Section>

      <FinalCtaSection />
    </main>
  );
}
