import Link from "next/link";

import { PostEditor } from "@/components/admin/post-editor";
import { PageHeader } from "@/components/admin/ui";
import { buttonStyles } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { requireAdmin } from "@/lib/auth";
import { listAllPosts } from "@/lib/data/posts";

export const metadata = { title: "New Post" };

export default async function NewPostPage() {
  await requireAdmin();
  const categories = await listAllPosts()
    .then((posts) => [...new Set(posts.map((post) => post.category).filter(Boolean))])
    .catch(() => []);

  return (
    <>
      <PageHeader
        actions={
          <Link className={buttonStyles({ variant: "outline" })} href="/admin/blogs">
            Back to posts
          </Link>
        }
        eyebrow="Blog"
        title="New Post"
      />
      <PostEditor categories={categories} siteUrl={siteConfig.url} />
    </>
  );
}
