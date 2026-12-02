import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export const csPortfolioTags = [
  'Game',
  'Programming',
  'Tools',
  'Engine',
  'Graphics',
  'Audio',
] as const;

export const musicPortfolioTags = ['Music', 'Sound Design'] as const;

function hasAnyTag(project: Project, tags: readonly string[]) {
  return project.data.tags.some((tag) => tags.includes(tag));
}

export function inCsPortfolio(project: Project) {
  return hasAnyTag(project, csPortfolioTags);
}

export function inMusicPortfolio(project: Project) {
  return hasAnyTag(project, musicPortfolioTags);
}

export function byOrder(a: Project, b: Project) {
  return a.data.order - b.data.order;
}
