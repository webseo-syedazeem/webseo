import type { CSSProperties } from "react";

/** Widths of the smaller copies made by scripts/generate-image-variants.mjs. */
export const responsiveImageWidths = [640, 960, 1280] as const;

/** Same box model as next/image with `fill`: covers its positioned parent. */
const fillStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  color: "transparent",
};

type ResponsiveImageProps = {
  /** Path of the full-size WebP in /public, e.g. "/images/pages/about-hero.webp". */
  src: string;
  alt: string;
  /** Pixel width of the full-size file. */
  width: number;
  sizes: string;
  className?: string;
  /** Set only for the image that is the largest element above the fold. */
  priority?: boolean;
};

/**
 * A static image with pre-built smaller copies, so phones and tablets do not
 * download the desktop file. The copies are plain files served by the CDN:
 * no image is resized at request time.
 */
export function ResponsiveImage({ src, alt, width, sizes, className, priority = false }: ResponsiveImageProps) {
  const base = src.replace(/.webp$/, "");
  const srcSet = [
    ...responsiveImageWidths.filter((size) => size < width).map((size) => `${base}-${size}.webp ${size}w`),
    `${src} ${width}w`,
  ].join(", ");

  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized static files; next/image would resize them at request time
    <img
      alt={alt}
      className={className}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      src={src}
      srcSet={srcSet}
      style={fillStyle}
    />
  );
}
