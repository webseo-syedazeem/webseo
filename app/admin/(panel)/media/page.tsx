import { MediaCard } from "@/components/admin/media-card";
import { MediaUploader } from "@/components/admin/media-uploader";
import { Card, DbError, EmptyState, PageHeader, adminStyles as styles } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { listMedia, type MediaItem } from "@/lib/data/media";

export const metadata = { title: "Media Library" };

export default async function MediaPage() {
  await requireAdmin();

  let media: MediaItem[] | null = null;
  try {
    media = await listMedia();
  } catch {
    media = null;
  }

  return (
    <>
      <PageHeader
        description="Upload images for blog posts and social sharing. Copy an image URL and paste it into a post or an SEO image field."
        eyebrow="Content"
        title="Media Library"
      />

      <div style={{ display: "grid", gap: "var(--space-5)" }}>
        <Card title="Upload">
          <MediaUploader />
        </Card>

        {!media ? (
          <DbError />
        ) : media.length === 0 ? (
          <Card>
            <EmptyState description="Uploaded images will appear here." icon="layers" title="No images yet" />
          </Card>
        ) : (
          <section aria-labelledby="media-library-heading" style={{ display: "grid", gap: "var(--space-3)" }}>
            <h2 className={styles.cardTitle} id="media-library-heading">
              Library · {media.length} {media.length === 1 ? "image" : "images"}
            </h2>
            <ul className={styles.mediaGrid}>
              {media.map((item) => (
                <MediaCard item={item} key={item.id} />
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
