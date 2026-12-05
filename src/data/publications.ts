/**
 * Publications list. In Phase 2 this comes from the Supabase `publications` table and Storage bucket `public-docs`.
 * Add a filePath only for a document management has approved for public download.
 * The Institutional Profile 2026 print PDF must NOT be published as-is: its annex reproduces the CAC status report,
 * which contains trustees' dates of birth, emails and home addresses.
 */
export interface Publication {
  slug: string;
  title: string;
  category: 'organisational-profile' | 'annual-reports' | 'programme-briefs' | 'concept-notes' | 'research' | 'newsletters';
  summary: string;
  filePath?: string;
  sizeKb?: number;
}

export const publications: Publication[] = [
  {
    slug: 'institutional-profile-2026',
    title: 'Institutional Profile 2026',
    category: 'organisational-profile',
    summary: 'Our history, programmes, governance, capacity and partnership opportunities.',
  },
  {
    slug: 'd-ifeg-concept-note',
    title: 'D-IFEG concept note',
    category: 'concept-notes',
    summary: 'Design of the DAIDAITO Integrated Family Education and Graduation Model, 2026.',
  },
];
