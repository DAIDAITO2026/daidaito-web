import type { ContentAdapter } from './types';
import { getBuildClient } from '@/lib/supabase/client';

/**
 * Phase 2 adapter. Signatures are final; bodies are implemented in Prompt 2
 * against the tables in docs/supabase/draft-schema.sql.
 * Each query must filter to published / public rows even though RLS also does.
 */
function notReady(name: string): never {
  throw new Error(
    `supabase-adapter.${name} is not implemented yet. Keep DATA_BACKEND=static until Prompt 2 completes the integration.`,
  );
}

export const supabaseAdapter: ContentAdapter = {
  async getProgrammes() {
    getBuildClient();
    return notReady('getProgrammes');
  },
  async getRelationships() {
    getBuildClient();
    return notReady('getRelationships');
  },
  async getPriorities() {
    return notReady('getPriorities');
  },
  async getLatestNews() {
    getBuildClient();
    return notReady('getLatestNews');
  },
};
