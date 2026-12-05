import type { Programme, Priority } from '@/lib/types/domain';

/**
 * Programme portfolio. Status labels follow the Institutional Profile 2026:
 * active = operating now; designed = model complete, pilot awaiting financing;
 * emerging = early activity or in-kind support, not funded at scale; planned = no activity yet.
 */
export const programmes: Programme[] = [
  {
    slug: 'mainstream-primary',
    title: 'Mainstream primary education',
    area: 'Education and human development',
    status: 'active',
    summary: 'Free lower-primary classes on weekday mornings at the DAIDAITO Development Academy.',
    href: '/academy#streams',
    sortOrder: 10,
  },
  {
    slug: 'abep',
    title: 'Weekend Accelerated Basic Education',
    area: 'Accelerated and flexible learning',
    status: 'active',
    summary: 'A condensed basic education cycle for older out-of-school children who cannot attend on weekdays.',
    href: '/academy#abep',
    sortOrder: 20,
  },
  {
    slug: 'foundational-literacy',
    title: 'Foundational literacy and numeracy',
    area: 'Education and human development',
    status: 'active',
    summary: 'Phonics-based reading and daily number practice in every class, using donated Jolly Phonics resources.',
    href: '/programmes#foundational-literacy',
    sortOrder: 30,
  },
  {
    slug: 'digital-inclusion',
    title: 'Community Computer School',
    area: 'Digital inclusion',
    status: 'emerging',
    summary: 'Two donated laptops form the start of a community computer school. We are seeking edtech partners.',
    href: '/programmes#digital-inclusion',
    sortOrder: 40,
  },
  {
    slug: 'd-ifeg',
    title: 'D-IFEG family education and graduation model',
    area: "Women's economic empowerment",
    status: 'designed',
    summary: "Links each enrolled child with enterprise capital, training, savings and a cooperative for the child's mother.",
    href: '/d-ifeg',
    sortOrder: 50,
  },
  {
    slug: 'health-wash',
    title: 'Health, water and sanitation',
    area: 'Health awareness and social welfare',
    status: 'emerging',
    summary: 'Toilet facilities and hygiene routines at the Academy. Water points and health awareness sessions are planned.',
    href: '/programmes#health-wash',
    sortOrder: 60,
  },
  {
    slug: 'child-protection',
    title: 'Child protection and social welfare',
    area: 'Community development',
    status: 'emerging',
    summary: 'Safeguarding within the Academy and support for the most vulnerable households.',
    href: '/programmes#child-protection',
    sortOrder: 70,
  },
  {
    slug: 'environment',
    title: 'Climate and environmental sustainability',
    area: 'Environmental sustainability',
    status: 'planned',
    summary: 'A registered objective. Solar school bags have been received; climate education and solar power for the Academy are planned.',
    href: '/programmes#environment',
    sortOrder: 80,
  },
  {
    slug: 'teacher-development',
    title: 'Teacher and facilitator development',
    area: 'Education and human development',
    status: 'planned',
    summary: 'Structured training and coaching for teachers and fellows.',
    href: '/programmes#teacher-development',
    sortOrder: 90,
  },
];

/** Areas for collaboration, from the November 2026 profile (p.9). */
export const priorities: Priority[] = [
  {
    slug: 'foundational-learning',
    title: 'Foundational learning',
    detail: 'Readers, phonics and numeracy materials, classroom practice, learning assessments and teacher mentoring.',
  },
  {
    slug: 'digital-inclusion',
    title: 'Digital inclusion',
    detail: 'Devices, offline learning content, ICT support and supervised learner access.',
  },
  {
    slug: 'safer-spaces',
    title: 'Safer learning spaces',
    detail: 'Furniture, repairs, water and sanitation, handwashing facilities and reliable power.',
  },
  {
    slug: 'educators',
    title: 'Educator development',
    detail: 'Practical training, lesson planning, classroom management and ongoing coaching.',
  },
  {
    slug: 'institutional',
    title: 'Institutional strengthening',
    detail: 'Safeguarding, monitoring and learning systems, financial controls and partner reporting.',
  },
];

/** Registered areas of work (CAC constitution, Article 3, as presented in the brief). */
export const areasOfWork = [
  { title: 'Education and human development', note: 'Education, capacity building and skills' },
  { title: 'Community development', note: 'Programmes shaped with the communities we serve' },
  { title: 'Health awareness', note: 'Preventive health information for families' },
  { title: 'Poverty alleviation and social welfare', note: 'Support for households under economic pressure' },
  { title: 'Environmental sustainability', note: 'Climate-change awareness and care for natural resources' },
];
