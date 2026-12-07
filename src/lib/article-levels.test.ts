import { describe, expect, it } from 'vitest';
import { filterArticlesByLevel, isSchoolLevel } from './article-levels';

const articles = [
  { id: 'young', school_level: 'elementary', subject: 'dance history' },
  { id: 'teen', school_level: 'middle', subject: 'anatomy' },
  { id: 'older', school_level: 'high', subject: 'physics' },
  { id: 'existing', school_level: null, subject: 'ballet' },
];

describe('school reading levels', () => {
  it('filters elementary articles independently of subject', () => {
    expect(filterArticlesByLevel(articles, 'elementary').map((a) => a.id)).toEqual(['young']);
  });
  it('filters middle school articles', () => {
    expect(filterArticlesByLevel(articles, 'middle').map((a) => a.id)).toEqual(['teen']);
  });
  it('filters high school articles', () => {
    expect(filterArticlesByLevel(articles, 'high').map((a) => a.id)).toEqual(['older']);
  });
  it('keeps unclassified existing articles visible under all levels', () => {
    expect(filterArticlesByLevel(articles, 'all').map((a) => a.id)).toEqual(['young', 'teen', 'older', 'existing']);
  });
  it('accepts only the three school levels', () => {
    expect(['elementary', 'middle', 'high'].every(isSchoolLevel)).toBe(true);
    expect(isSchoolLevel('beginner')).toBe(false);
    expect(isSchoolLevel('')).toBe(false);
  });
});