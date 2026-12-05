/**
 * Domain types shared by the public website and the Phase 2 admin portal.
 * Field names mirror docs/supabase/draft-schema.sql (snake_case in SQL,
 * camelCase here; adapters map between them).
 */

export type ProgrammeStatus = 'active' | 'designed' | 'emerging' | 'planned';
export type ContentStatus = 'draft' | 'in_review' | 'published' | 'archived';
/** Labels follow the Foundation's Institutional Profile 2026. */
export type EvidenceStatus = ProgrammeStatus | 'confirmed' | 'prospective';

export type RelationshipType =
  | 'in_kind_donor'
  | 'learning_environment_support'
  | 'regulator'
  | 'programme_placement'
  | 'prospective'
  | 'funder'
  | 'implementing_partner';

export type EnquiryType =
  | 'general'
  | 'partnership'
  | 'volunteer'
  | 'academy'
  | 'technical_assistance'
  | 'in_kind';

export interface Programme {
  slug: string;
  title: string;
  area: string;
  status: ProgrammeStatus;
  summary: string;
  href?: string;
  sortOrder: number;
}

export interface InstitutionalRelationship {
  slug: string;
  name: string;
  relationshipType: RelationshipType;
  relationshipLabel: string;
  description: string;
  evidenceNote: string;
  websiteUrl?: string;
  logoPath?: string;
  documentedOn?: string; // ISO date
  needsConfirmation: boolean;
  sortOrder: number;
}

export interface NewsPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string; // ISO date
  coverPath?: string;
  bodyHtml?: string;
}

export interface Priority {
  slug: string;
  title: string;
  detail: string;
}

/** Payload shape posted by every public form. Validated again server-side in Phase 2. */
export interface EnquirySubmission {
  type: EnquiryType;
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  subject?: string;
  message: string;
  consent: true;
  sourcePage: string;
}
