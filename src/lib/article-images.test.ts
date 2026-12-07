import { describe, expect, it } from 'vitest';
import { articleImageExtension, validateArticleImage } from './article-images';

describe('article pictures', () => {
  it('accepts JPEG, PNG, and WebP only', () => {
    expect(articleImageExtension('image/jpeg')).toBe('jpg');
    expect(articleImageExtension('image/png')).toBe('png');
    expect(articleImageExtension('image/webp')).toBe('webp');
    expect(articleImageExtension('image/svg+xml')).toBeNull();
  });
  it('rejects pictures larger than 5 MB', async () => {
    const file = new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'large.jpg', { type: 'image/jpeg' });
    expect(await validateArticleImage(file)).not.toBeNull();
  });
  it('accepts a PNG signature and rejects a disguised file', async () => {
    expect(await validateArticleImage(new File([new Uint8Array([137,80,78,71,13,10,26,10])], 'cover.png', { type: 'image/png' }))).toBeNull();
    expect(await validateArticleImage(new File(['not an image'], 'cover.png', { type: 'image/png' }))).not.toBeNull();
  });
});