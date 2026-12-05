import { removeMedia } from "@/app/admin/actions/media";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { MediaUploader } from "@/components/admin/media-uploader";
import { CopyField } from "@/components/admin/copy-field";
import { Card, DbError, EmptyState, PageHeader, adminStyles as styles } from "@/components/admin/ui";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { requireAdmin } from "@/lib/auth";
import { listMedia, type MediaItem } from "@/lib/data/media";
import { formatBytes, formatDate } from "@/lib/format";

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
        description="Upload images for blog posts and social sharing. Copy an image URL and paste it into a post or SEO field."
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
          <ul className={styles.mediaGrid}>
            {media.map((item) => (
              <li className={styles.mediaItem} key={item.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={item.name} className={styles.mediaThumb} loading="lazy" src={item.url} />
                <div className={styles.mediaMeta}>
                  <span className={styles.mediaName} title={item.name}>
                    {item.name}
                  </span>
                  <span className="field-hint">
                    {formatBytes(item.size)} · {formatDate(item.createdAt)}
                  </span>
                  <div className={styles.urlRow}>
                    <CopyField value={item.url} />
                    <form action={removeMedia}>
                      <input name="id" type="hidden" value={item.id} />
                      <ConfirmButton
                        aria-label={`Delete ${item.name}`}
                        className={`${styles.iconButton} ${styles.dangerButton}`}
                        message="Delete this image? Posts using it will show a broken image."
                      >
                        <FeatureIcon name="trash" />
                      </ConfirmButton>
                    </form>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
