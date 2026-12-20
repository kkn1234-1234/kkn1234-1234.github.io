"use client";

/** Names a resized copy beside the original. Must match scripts/export-images.mjs. */
export default function exportImageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  return `${src}.w${width}q${quality ?? 75}.webp`;
}
