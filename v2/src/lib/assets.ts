import type { ImageMetadata } from 'astro';

const images = import.meta.glob('../assets/images/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, ImageMetadata>;

export function imageByFilename(filename: string): ImageMetadata {
  const key = Object.keys(images).find((path) => path.endsWith(`/${filename}`));

  if (!key) {
    throw new Error(`Image not found in src/assets/images: ${filename}`);
  }

  return images[key];
}
