/**
 * Build-time Supabase access (Phase 2).
 * - Reads SUPABASE_URL and SUPABASE_ANON_KEY (server-side only; not PUBLIC_ prefixed).
 * - Never import this from client-side scripts.
 * - The service role key is used only in netlify/functions, never here.
 * `@supabase/supabase-js` is added as a dependency in Prompt 2.
 */
export interface SupabaseBuildConfig {
  url: string;
  anonKey: string;
}

export function getBuildConfig(): SupabaseBuildConfig | null {
  const url = import.meta.env.SUPABASE_URL;
  const anonKey = import.meta.env.SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function getBuildClient(): SupabaseBuildConfig {
  const config = getBuildConfig();
  if (!config) {
    throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY are not set. No database is configured for this build.');
  }
  // Prompt 2: return createClient(config.url, config.anonKey, { auth: { persistSession: false } })
  return config;
}
