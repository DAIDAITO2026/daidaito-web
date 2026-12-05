import { formsBackend } from '../backend';

/** Where a public form posts to. Netlify Forms now; the Supabase-backed function in Phase 2. */
export function formAction(successPath = '/thank-you'): string {
  return formsBackend === 'supabase' ? '/.netlify/functions/submit-enquiry' : successPath;
}

export const usesNetlifyForms = formsBackend === 'netlify';
