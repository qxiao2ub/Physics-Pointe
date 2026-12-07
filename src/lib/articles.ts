import { queryOptions } from '@tanstack/react-query';
import { listArticles } from './articles.functions';

export const articlesQuery = queryOptions({ queryKey: ['articles'], queryFn: () => listArticles() });

export function validArticleUrl(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === 'https:' || url.protocol === 'http:') && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}