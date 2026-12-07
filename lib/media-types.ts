/** Image rules shared by the upload form (browser) and the server. */
export const allowedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"] as const;
export type ImageType = (typeof allowedImageTypes)[number];

export const maxImageBytes = 3 * 1024 * 1024;
/** Room for the multipart form wrapper around the file. */
export const maxUploadRequestBytes = maxImageBytes + 64 * 1024;

const ascii = (bytes: Uint8Array, start: number, end: number) =>
  String.fromCharCode(...bytes.subarray(start, end));

/**
 * Identifies an image from its first bytes ("magic numbers"). The type the
 * browser reports is only a label and can be forged; this looks at the file.
 */
export function detectImageType(bytes: Uint8Array): ImageType | null {
  if (bytes.length < 12) return null;

  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";

  if (
    bytes[0] === 0x89 && ascii(bytes, 1, 4) === "PNG" &&
    bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  const head = ascii(bytes, 0, 6);
  if (head === "GIF87a" || head === "GIF89a") return "image/gif";

  if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 12) === "WEBP") return "image/webp";

  if (ascii(bytes, 4, 8) === "ftyp") {
    const brand = ascii(bytes, 8, 12);
    if (brand === "avif" || brand === "avis") return "image/avif";
  }

  return null;
}

/** Keeps a readable file name without path parts or control characters. */
export function cleanFileName(name: string) {
  const cleaned = name
    .replace(/^.*[\\/]/, "")
    .replace(/[\u0000-\u001f\u007f<>:"|?*]/g, "")
    .trim()
    .slice(0, 120);
  return cleaned || "image";
}
