import { getCollection } from 'astro:content';
import { programmes, priorities } from '@/data/programmes';
import { relationships } from '@/data/relationships';
import type { ContentAdapter } from './types';

const bySort = <T extends { sortOrder: number }>(a: T, b: T) => a.sortOrder - b.sortOrder;

export const staticAdapter: ContentAdapter = {
  async getProgrammes() {
    return [...programmes].sort(bySort);
  },
  async getRelationships() {
    return [...relationships].sort(bySort);
  },
  async getPriorities() {
    return priorities;
  },
  async getLatestNews(limit) {
    const posts = await getCollection('news', ({ data }) => !data.draft);
    return posts
      .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime())
      .slice(0, limit)
      .map((p) => ({
        slug: p.id,
        title: p.data.title,
        excerpt: p.data.excerpt,
        publishedAt: p.data.publishedAt.toISOString(),
        coverPath: p.data.cover,
      }));
  },
};
