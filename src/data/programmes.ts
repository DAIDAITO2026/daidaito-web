import type { Programme, Priority } from '@/lib/types/domain';

/** Programme portfolio. Status reflects documentary evidence, not ambition. */
export const programmes: Programme[] = [
  {
    slug: 'academy-primary',
    title: 'Mainstream primary education',
    area: 'Education and human development',
    status: 'operating',
    summary: 'Free classroom-based lower primary learning at the DAIDAITO Development Academy.',
    href: '/academy',
    sortOrder: 10,
  },
  {
    slug: 'weekend-learning',
    title: 'Weekend learning',
    area: 'Accelerated and flexible learning',
    status: 'operating',
    summary: 'Weekend classes for children who cannot attend a conventional school day.',
    href: '/academy',
    sortOrder: 20,
  },
  {
    slug: 'foundational-literacy',
    title: 'Foundational literacy and numeracy',
    area: 'Education and human development',
    status: 'operating',
    summary: 'Phonics-based reading, early writing and numeracy, supported by donated Jolly Phonics materials.',
    href: '/programmes',
    sortOrder: 30,
  },
  {
    slug: 'digital-inclusion',
    title: 'Community Computer School',
    area: 'Digital inclusion',
    status: 'planned',
    summary: 'Supervised access to devices and offline learning content, starting with two donated laptops.',
    href: '/programmes',
    sortOrder: 40,
  },
  {
    slug: 'd-ifeg',
    title: 'D-IFEG family education and graduation model',
    area: "Women's economic empowerment",
    status: 'proposed_pilot',
    summary: 'Links each enrolled child with enterprise capital, training and a cooperative for the child’s mother.',
    href: '/d-ifeg',
    sortOrder: 50,
  },
  {
    slug: 'community-health-welfare',
    title: 'Health awareness and social welfare',
    area: 'Community development',
    status: 'planned',
    summary: 'Community health awareness and welfare support, a registered objective of the Foundation.',
    href: '/programmes',
    sortOrder: 60,
  },
  {
    slug: 'environment',
    title: 'Environmental sustainability',
    area: 'Environmental sustainability',
    status: 'planned',
    summary: 'Climate-change and environmental awareness, a registered objective of the Foundation.',
    href: '/programmes',
    sortOrder: 70,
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
