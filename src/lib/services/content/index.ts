import { dataBackend } from '../backend';
import { staticAdapter } from './static-adapter';
import { supabaseAdapter } from './supabase-adapter';
import type { ContentAdapter } from './types';

/** The only entry point pages use for content. */
export const content: ContentAdapter = dataBackend === 'supabase' ? supabaseAdapter : staticAdapter;
export type { ContentAdapter };
