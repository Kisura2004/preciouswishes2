export interface OptimizedCoverImageResult {
  dataUrl: string;
  originalBytes: number;
  optimizedBytes: number;
  width: number;
  height: number;
  mimeType: string;
}

const ACCEPTED_MIME_RE = /^image\/(jpeg|jpg|png|webp|avif)$/i;
const SERVER_MAX_COVER_BYTES = 700 * 1024;

/**
 * Optimizes any couple cover photo on-device in-browser before upload:
 * - Decodes off-thread via createImageBitmap when available
 * - Caps largest side to maxDimension (default 1400px -> ~2x retina crisp)
 * - Proportionally downscales & compresses to target <= 175 KB WebP (or white-backed JPEG fallback)
 */
export async function optimizeWeddingCoverImage(
  file: File,
  options: { maxDimension?: number; maxTargetBytes?: number } = {}
): Promise<OptimizedCoverImageResult> {
  if (!file) {
    throw new Error('No image file selected.');
  }
  if (file.type && !ACCEPTED_MIME_RE.test(file.type)) {
    throw new Error('Please upload a JPG, PNG, WebP, or AVIF image.');
  }

  const maxDimension = options.maxDimension ?? 1400;
  const maxTargetBytes = options.maxTargetBytes ?? 175 * 1024;

  const { source, width: natW, height: natH, cleanup } = await loadDrawableImage(file);

  try {
    let targetW = natW;
    let targetH = natH;
    if (natW > maxDimension || natH > maxDimension) {
      const ratio = maxDimension / Math.max(natW, natH);
      targetW = Math.max(1, Math.round(natW * ratio));
      targetH = Math.max(1, Math.round(natH * ratio));
    }

    const encodeAt = (w: number, h: number, mime: string, quality: number): string => {
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas is unavailable for image optimization.');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      if (mime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(source, 0, 0, w, h);
      return canvas.toDataURL(mime, quality);
    };

    const webpProbe = encodeAt(4, 4, 'image/webp', 0.8);
    const exportMime = webpProbe.startsWith('data:image/webp') ? 'image/webp' : 'image/jpeg';

    let finalW = targetW;
    let finalH = targetH;
    let dataUrl = encodeAt(finalW, finalH, exportMime, 0.82);
    let optimizedBytes = estimateBase64Bytes(dataUrl);

    for (const q of [0.74, 0.66, 0.56]) {
      if (optimizedBytes <= maxTargetBytes) break;
      dataUrl = encodeAt(finalW, finalH, exportMime, q);
      optimizedBytes = estimateBase64Bytes(dataUrl);
    }

    for (const scale of [0.8, 0.75, 0.72]) {
      if (optimizedBytes <= maxTargetBytes) break;
      const nextW = Math.max(1, Math.round(finalW * scale));
      const nextH = Math.max(1, Math.round(finalH * scale));
      if (Math.max(nextW, nextH) < 420) break;
      finalW = nextW;
      finalH = nextH;
      dataUrl = encodeAt(finalW, finalH, exportMime, 0.62);
      optimizedBytes = estimateBase64Bytes(dataUrl);
    }

    if (optimizedBytes > SERVER_MAX_COVER_BYTES) {
      throw new Error(
        `Compressed image (${formatKbSize(optimizedBytes)}) exceeds the 700 KB upload limit. Please try a simpler or lower-resolution photo.`
      );
    }

    return {
      dataUrl,
      originalBytes: file.size,
      optimizedBytes,
      width: finalW,
      height: finalH,
      mimeType: exportMime,
    };
  } finally {
    cleanup();
  }
}

function estimateBase64Bytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx < 0) return dataUrl.length;
  const b64Len = dataUrl.length - (commaIdx + 1);
  return Math.round((b64Len * 3) / 4);
}

async function loadDrawableImage(file: File): Promise<{
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
}> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fall back to standard Image object
    }
  }

  const objectUrl = URL.createObjectURL(file);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({
        source: img,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode selected image file.'));
    };
    img.src = objectUrl;
  });
}

export function formatKbSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
