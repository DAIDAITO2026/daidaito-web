import type { InstitutionalRelationship } from '@/lib/types/domain';

/**
 * Institutional relationships named in the November 2026 organisational profile,
 * plus Solardero (evidenced by poster and photographs; confirmation pending).
 * Relationship labels follow the profile. Do not upgrade a label without evidence.
 * Website URLs are included only where verified (5 Dec 2026).
 */
export const relationships: InstitutionalRelationship[] = [
  {
    slug: 'universal-learning-solutions',
    logoPath: '/images/partners/universal-learning-solutions.webp',
    name: 'Universal Learning Solutions Initiative',
    relationshipType: 'in_kind_donor',
    relationshipLabel: 'In-kind literacy donor',
    description:
      'Donated Jolly Phonics books, readers and early literacy materials for foundational reading and writing at the Academy.',
    evidenceNote: 'Donation letter, 5 October 2026',
    documentedOn: '2026-10-05',
    needsConfirmation: false,
    sortOrder: 10,
  },
  {
    slug: 'ehealth-africa',
    logoPath: '/images/partners/ehealth-africa.webp',
    name: 'eHealth Africa',
    relationshipType: 'in_kind_donor',
    relationshipLabel: 'In-kind technology donor',
    description:
      "Donated two Lenovo ThinkPad laptops for the Foundation's Community Computer School initiative.",
    evidenceNote: 'Donation letter, 10 November 2026',
    websiteUrl: 'https://www.ehealthafrica.org',
    documentedOn: '2026-11-10',
    needsConfirmation: false,
    sortOrder: 20,
  },
  {
    slug: 'solardero',
    logoPath: '/images/partners/solardero.webp',
    name: 'Solardero Foundation',
    relationshipType: 'in_kind_donor',
    relationshipLabel: 'In-kind donor',
    description: 'Provided solar-powered school bags with lamps for Academy pupils.',
    evidenceNote: 'Institutional Profile 2026; donation poster and photographs',
    websiteUrl: 'https://solardero.org',
    needsConfirmation: false,
    sortOrder: 30,
  },
  {
    slug: 'nutri-k',
    logoPath: '/images/partners/nutri-k.webp',
    name: 'Nutri K',
    relationshipType: 'learning_environment_support',
    relationshipLabel: 'Learning environment support',
    description: 'Supported renovation of the Academy learning environment.',
    evidenceNote: 'On-site project signage',
    needsConfirmation: false,
    sortOrder: 40,
  },
  {
    slug: 'kano-state-government',
    logoPath: '/images/partners/kano-state-government.webp',
    name: 'Kano State Government',
    relationshipType: 'regulator',
    relationshipLabel: 'Regulatory authority',
    description:
      'The Academy holds state education registrations, including with the Kano State Private and Voluntary Institutions Board and the Kano State Agency for Mass Education.',
    evidenceNote: 'Certificates KPVIB-3625 and AME/NGO/REG/NO 042/2026',
    needsConfirmation: false,
    sortOrder: 50,
  },
  {
    slug: 'undp-njfp',
    logoPath: '/images/partners/undp.webp',
    name: 'UNDP / Nigeria Jubilee Fellows Programme',
    relationshipType: 'programme_placement',
    relationshipLabel: 'Programme-linked placement',
    description:
      'Two fellows placed with the Foundation through the Nigeria Jubilee Fellows Programme, as reported by the Foundation.',
    evidenceNote: 'Reported by the Foundation',
    websiteUrl: 'https://www.njfp.ng',
    needsConfirmation: false,
    sortOrder: 60,
  },
  {
    slug: 'giggle-academy',
    logoPath: '/images/partners/giggle-academy.webp',
    name: 'Giggle Academy',
    relationshipType: 'prospective',
    relationshipLabel: 'Prospective learning engagement',
    description:
      'Tablet-based learning explored; the Foundation has applied to become a partner school.',
    evidenceNote: 'Application submitted, as reported by the Foundation',
    websiteUrl: 'https://giggleacademy.com',
    needsConfirmation: false,
    sortOrder: 70,
  },
  {
    slug: 'brac',
    name: 'BRAC',
    relationshipType: 'prospective',
    relationshipLabel: 'Prospective: exploratory discussions',
    description: 'Exploratory discussions on education programming. First meeting held on 28 September 2026. No agreement yet.',
    evidenceNote: 'Institutional Profile 2026',
    websiteUrl: 'https://www.brac.net',
    documentedOn: '2026-09-28',
    needsConfirmation: false,
    sortOrder: 80,
  },
];
