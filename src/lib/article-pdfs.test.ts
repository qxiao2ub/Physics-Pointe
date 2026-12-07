import { describe, expect, it } from 'vitest';
import { MAX_PDF_BYTES, validateArticlePdf } from './article-pdfs';

describe('article PDF uploads', () => {
  it('accepts a PDF document', async () => {
    expect(await validateArticlePdf(new File(['%PDF-1.7\n'], 'article.pdf', { type: 'application/pdf' }))).toBeNull();
  });
  it('rejects non-PDF uploads even when renamed', async () => {
    expect(await validateArticlePdf(new File(['not a pdf'], 'article.pdf', { type: 'application/pdf' }))).toBe('This file is not a valid PDF.');
  });
  it('limits uploads to 10 MB', async () => {
    expect(MAX_PDF_BYTES).toBe(10485760);
    expect(await validateArticlePdf(new File([new Uint8Array(10485761)], 'article.pdf', { type: 'application/pdf' }))).toBe('Choose a PDF smaller than 10 MB.');
  });
});