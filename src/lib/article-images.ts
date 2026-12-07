export const ARTICLE_IMAGE_BUCKET = 'article-images';
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function articleImageExtension(type: string): string | null {
  return ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' } as Record<string, string>)[type] ?? null;
}

export async function validateArticleImage(file: File): Promise<string | null> {
  const extension = articleImageExtension(file.type);
  if (!extension) return 'Choose a JPG, PNG, or WebP picture.';
  if (file.size > MAX_IMAGE_BYTES) return 'Choose a picture smaller than 5 MB.';
  if (!file.size) return 'This picture is empty.';
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const valid = extension === 'jpg' ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255
    : extension === 'png' ? [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte)
    : new TextDecoder().decode(bytes.slice(0, 4)) === 'RIFF' && new TextDecoder().decode(bytes.slice(8, 12)) === 'WEBP';
  return valid ? null : 'This file is not a valid picture.';
}