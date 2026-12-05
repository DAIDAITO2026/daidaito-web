/**
 * Organisation content for the About page.
 * Sources: CAC records (trustees) and the Institutional Profile 2026 (history, team, statements).
 */

/**
 * Vision and mission appear in the Institutional Profile 2026, but the website brief
 * requires management confirmation of formal adoption before publication.
 * Set to true only after the Board confirms adoption.
 */
export const visionMissionAdopted = false;

export const vision =
  'A Kano, and a Northern Nigeria, where every child learns and every family has the means to keep that child in school.';
export const mission =
  'To open practical pathways into learning for out-of-school children and to strengthen the economic security of their households, through community-owned institutions that measure what they achieve and report it honestly.';

export const values = [
  { title: 'Equity', text: 'We prioritise those most often left out: children who work, girls, and households headed by women.' },
  { title: 'Fairness', text: 'We select beneficiaries through transparent, community-validated criteria and publish how decisions are made.' },
  { title: 'Justice', text: 'We treat access to learning as a right, and safeguarding as a duty we owe every child in our care.' },
  { title: 'Accountability', text: 'We count attendance and learning as well as enrolment, and we separate results from intentions.' },
  { title: 'Community ownership', text: 'Parents, local leaders and teachers help design, run and review what we do.' },
];

export const timeline = [
  { when: '2025', title: 'Origin', text: 'Industrial mapping work across Kano State shows large numbers of school-age children hawking near business premises. The idea of an equity-focused foundation takes shape.' },
  { when: 'Feb 2026', title: 'School registration', text: 'DAIDAITO Development Academy, Tudun Murtala, is registered by the Kano State Private and Voluntary Institutions Board (KPVIB-3625).' },
  { when: 'Jul 2026', title: 'Incorporation', text: 'The Corporate Affairs Commission registers DAIDAITO Development Foundation as an Incorporated Trustee (IT No. 9649936) on 2 July. Tax clearance and SCUML registration follow the same month.' },
  { when: 'Jul–Aug 2026', title: 'Facility renovated', text: 'Nutri K renovates the community school building as in-kind support: classrooms, an office and a toilet block.' },
  { when: 'Aug 2026', title: 'Non-formal education registration', text: 'Registered by the Kano State Agency for Mass Education as a Voluntary Adult Education Centre (AME/NGO/REG/NO 042/2026).' },
  { when: 'Sep 2026', title: 'Academy opens', text: 'The first cohort of 80 pupils begins, with uniforms and learning materials provided by the Trustees. Two Nigeria Jubilee Fellows are placed with the Foundation.' },
  { when: 'Oct 2026', title: 'Literacy resources', text: 'Universal Learning Solutions Initiative donates Jolly Phonics and early reading resources (5 October).' },
  { when: 'Nov–Dec 2026', title: 'Growing support', text: 'eHealth Africa donates two laptops for digital learning (10 November). Solardero provides solar-powered school bags for pupils.' },
];

export interface Person {
  name: string;
  role: string;
  bio: string;
  photo?: string; // path under /images/team/
}

/** Trustees as recorded by the Corporate Affairs Commission (appointed 2 July 2026). */
export const trustees: Person[] = [
  {
    name: 'Abdullahi Shehu Sani',
    role: 'Chairman, Board of Trustees',
    bio: 'Founder of the Foundation. Chairs the Board and the Executive Committee.',
    photo: '/images/team/abdullahi-shehu-sani.webp',
  },
  {
    name: 'Suleiman Sabiu Sani',
    role: 'Trustee and Secretary',
    bio: 'Secretary to the Board, responsible for statutory records and the common seal. Also serves as Head of Academics.',
    photo: '/images/team/suleiman-sabiu-sani.webp',
  },
  {
    name: 'Fatima Umar Muhammad',
    role: 'Trustee',
    bio: "Registered trustee in the Foundation's CAC incorporation records.",
  },
];

export const executiveDirector: Person = {
  name: 'Abdullahi Shehu Sani',
  role: 'Founder and Executive Director',
  bio: 'Leads strategy, education programme development, community engagement, resource mobilisation and institutional relationships. He has more than eight years of experience in programme coordination, independent verification and monitoring and evaluation on World Bank-financed programmes in Northern Nigeria. He coordinates the EmpowerED girls\' education project in Kano through Diadem Consults Initiative and WRAPA, with Ford Foundation support, and was formerly Technical Assistant to the Director-General of the Kano State Investment Promotion Agency.',
  photo: '/images/team/abdullahi-shehu-sani.webp',
};

/** Titles of non-trustee team members are subject to ratification by the Board. Bios from the Institutional Profile 2026. */
export const managementTeam: Person[] = [
  {
    name: 'Suleiman Sabiu Sani',
    role: 'Head of Academics',
    bio: 'Biochemistry graduate with an NCE in Chemistry/Biology and classroom experience teaching science. Leads academic coordination, teacher guidance and education quality, and brings field verification experience in data collection.',
    photo: '/images/team/suleiman-sabiu-sani.webp',
  },
  {
    name: 'Hauwa Salmanu Muhammad',
    role: 'Programme Delivery and Community Health Lead',
    bio: 'Public health and epidemiology practitioner with more than five years of field experience in immunisation, surveillance and digital data collection. Leads community mobilisation, programme delivery, health awareness and referrals.',
    photo: '/images/team/hauwa-salmanu-muhammad.webp',
  },
  {
    name: 'Salim Suleiman Sani',
    role: 'Grants and Partnerships Coordinator',
    bio: 'Economics graduate and programme practitioner experienced in grant documentation, stakeholder coordination and partnership outreach. Supports funding applications, prospect tracking and donor engagement.',
    photo: '/images/team/salim-suleiman-sani.webp',
  },
  {
    name: 'Fatima Muftau',
    role: 'Monitoring, Evaluation and Learning Officer',
    bio: 'MEL professional experienced in results frameworks, indicator tracking, data quality and programme reporting, with practical skills in KoboToolbox, Excel and Power BI.',
    photo: '/images/team/fatima-muftau.webp',
  },
  {
    name: 'Muhammad Usman Atiku, Esq.',
    role: 'Legal Adviser',
    bio: 'Legal practitioner (LL.B, Bayero University Kano; B.L, Nigerian Law School), called to the Nigerian Bar in September 2025. Provides legal guidance, regulatory compliance support and documentation advice.',
    photo: '/images/team/muhammad-usman-atiku.webp',
  },
  {
    name: 'Sulaiman Muhammad',
    role: 'Communications and Media',
    bio: 'Journalist and researcher, and Best Graduating Student in Information and Media Studies at Bayero University Kano. Leads writing, digital storytelling, media documentation and public outreach.',
    photo: '/images/team/sulaiman-muhammad.webp',
  },
];

export const leadershipSummary =
  'Abdullahi Shehu Sani founded the Foundation and serves as Executive Director. He has more than eight years of experience in programme coordination, independent verification and monitoring and evaluation on World Bank-financed programmes in Northern Nigeria.';
