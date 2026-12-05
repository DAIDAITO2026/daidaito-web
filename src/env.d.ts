/// <reference types="astro/client" />
interface ImportMetaEnv {
  readonly DATA_BACKEND?: 'static' | 'supabase';
  readonly FORMS_BACKEND?: 'netlify' | 'supabase';
  readonly SUPABASE_URL?: string;
  readonly SUPABASE_ANON_KEY?: string;
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
