import type { InstitutionalRelationship, NewsPost, Programme, Priority } from '@/lib/types/domain';

/** Contract every content adapter implements. Pages depend on this, never on an adapter. */
export interface ContentAdapter {
  getProgrammes(): Promise<Programme[]>;
  getRelationships(): Promise<InstitutionalRelationship[]>;
  getPriorities(): Promise<Priority[]>;
  getLatestNews(limit: number): Promise<NewsPost[]>;
}
