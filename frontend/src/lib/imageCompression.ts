export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB
const COMPRESSION_THRESHOLD_BYTES = 900 * 1024; // Compress files larger than ~900 KB
const MAX_DIMENSION_PX = 1600;

export interface PreparedImageResult {
  file: File;
  originalBytes: number;
  finalBytes: number;
  wasCompressed: boolean;
}

export function isSupportedImageType(mimeType: string): boolean {
  const normalized = mimeType.toLowerCase();
  return (
    normalized === "image/jpeg" ||
    normalized === "image/jpg" ||
    normalized === "image/png" ||
    normalized === "image/webp"
  );
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Unable to decode the selected image."));
    };
    img.src = objectUrl;
  });
}

export async function compressImageIfNeeded(
  file: File
): Promise<PreparedImageResult> {
  const originalBytes = file.size;

  if (originalBytes <= COMPRESSION_THRESHOLD_BYTES) {
    return {
      file,
      originalBytes,
      finalBytes: originalBytes,
      wasCompressed: false,
    };
  }

  try {
    const img = await loadImageElement(file);
    const maxSide = Math.max(img.naturalWidth, img.naturalHeight);
    const scale = maxSide > MAX_DIMENSION_PX ? MAX_DIMENSION_PX / maxSide : 1;

    const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
    const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return {
        file,
        originalBytes,
        finalBytes: originalBytes,
        wasCompressed: false,
      };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const outputMime =
      file.type === "image/webp" ? "image/webp" : "image/jpeg";
    const outputExt = outputMime === "image/webp" ? "webp" : "jpg";

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, outputMime, 0.82)
    );

    if (!blob || blob.size >= originalBytes) {
      return {
        file,
        originalBytes,
        finalBytes: originalBytes,
        wasCompressed: false,
      };
    }

    const baseName = file.name.replace(/\.[^/.]+$/, "") || "crop-scan";
    const compressedFile = new File([blob], `${baseName}.${outputExt}`, {
      type: outputMime,
      lastModified: Date.now(),
    });

    return {
      file: compressedFile,
      originalBytes,
      finalBytes: compressedFile.size,
      wasCompressed: true,
    };
  } catch {
    return {
      file,
      originalBytes,
      finalBytes: originalBytes,
      wasCompressed: false,
    };
  }
}
