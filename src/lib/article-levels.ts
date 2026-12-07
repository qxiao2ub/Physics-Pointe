export const schoolLevels = [
  { value: 'elementary', label: 'Elementary School' },
  { value: 'middle', label: 'Middle School' },
  { value: 'high', label: 'High School' },
] as const;

export type SchoolLevel = (typeof schoolLevels)[number]['value'];
export type SchoolLevelFilter = 'all' | SchoolLevel;

export function isSchoolLevel(value: string): value is SchoolLevel {
  return schoolLevels.some((level) => level.value === value);
}

export function filterArticlesByLevel<T extends { school_level: string | null }>(articles: T[], level: SchoolLevelFilter): T[] {
  return level === 'all' ? articles : articles.filter((article) => article.school_level === level);
}

export function schoolLevelLabel(value: string | null) {
  return schoolLevels.find((level) => level.value === value)?.label ?? 'Not yet classified';
}