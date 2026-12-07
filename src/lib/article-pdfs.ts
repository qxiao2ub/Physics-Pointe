export const ARTICLE_PDF_BUCKET = 'article-pdfs';
export const MAX_PDF_BYTES = 10 * 1024 * 1024;

export async function validateArticlePdf(file: File): Promise<string | null> {
  if (!file.name.toLowerCase().endsWith('.pdf') || (file.type && file.type !== 'application/pdf')) return 'Choose a PDF file.';
  if (file.size > MAX_PDF_BYTES) return 'Choose a PDF smaller than 10 MB.';
  if (file.size === 0) return 'This PDF is empty.';
  const header = new TextDecoder().decode(await file.slice(0, 5).arrayBuffer());
  if (header !== '%PDF-') return 'This file is not a valid PDF.';
  return null;
}