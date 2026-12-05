/**
 * Selects the data and forms backends from build-time environment variables.
 * Phase 1: static + netlify. Phase 2 (Prompt 2): supabase + supabase.
 */
export type DataBackend = 'static' | 'supabase';
export type FormsBackend = 'netlify' | 'supabase';

export const dataBackend: DataBackend =
  import.meta.env.DATA_BACKEND === 'supabase' ? 'supabase' : 'static';

export const formsBackend: FormsBackend =
  import.meta.env.FORMS_BACKEND === 'supabase' ? 'supabase' : 'netlify';
