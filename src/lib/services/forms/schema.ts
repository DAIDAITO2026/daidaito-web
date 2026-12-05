import type { EnquiryType } from '@/lib/types/domain';

/**
 * Field rules shared by the browser (HTML attributes) and the Phase 2 function (server checks).
 * Public forms never ask for information about a child.
 */
export interface FieldRule {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
  required: boolean;
  maxLength: number;
  autocomplete?: string;
  options?: string[];
  hint?: string;
}

const base: FieldRule[] = [
  { name: 'fullName', label: 'Full name', type: 'text', required: true, maxLength: 120, autocomplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, maxLength: 160, autocomplete: 'email' },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', required: false, maxLength: 30, autocomplete: 'tel' },
];

export const formDefinitions: Record<EnquiryType | 'newsletter', { title: string; netlifyName: string; fields: FieldRule[] }> = {
  general: {
    title: 'General enquiry',
    netlifyName: 'general-enquiry',
    fields: [...base, { name: 'message', label: 'Your message', type: 'textarea', required: true, maxLength: 3000 }],
  },
  partnership: {
    title: 'Partnership enquiry',
    netlifyName: 'partnership-enquiry',
    fields: [
      ...base,
      { name: 'organisation', label: 'Organisation', type: 'text', required: true, maxLength: 160, autocomplete: 'organization' },
      {
        name: 'subject',
        label: 'Area of interest',
        type: 'select',
        required: true,
        maxLength: 80,
        options: ['Institutional partnership', 'Technical assistance', 'In-kind support', 'Programme collaboration', 'Resource mobilisation', 'Other'],
      },
      { name: 'message', label: 'How would you like to work with us?', type: 'textarea', required: true, maxLength: 3000 },
    ],
  },
  volunteer: {
    title: 'Volunteer enquiry',
    netlifyName: 'volunteer-enquiry',
    fields: [
      ...base,
      { name: 'subject', label: 'Skills or area you can help with', type: 'text', required: true, maxLength: 160 },
      { name: 'message', label: 'Availability and anything else we should know', type: 'textarea', required: true, maxLength: 3000 },
    ],
  },
  academy: {
    title: 'Academy information enquiry',
    netlifyName: 'academy-enquiry',
    fields: [
      ...base,
      {
        name: 'message',
        label: 'Your question',
        type: 'textarea',
        required: true,
        maxLength: 2000,
        hint: "Please do not include a child's name, age or other personal details. Our team will contact you.",
      },
    ],
  },
  technical_assistance: { title: 'Technical assistance', netlifyName: 'partnership-enquiry', fields: [] },
  in_kind: { title: 'In-kind support', netlifyName: 'partnership-enquiry', fields: [] },
  newsletter: {
    title: 'Newsletter',
    netlifyName: 'newsletter',
    fields: [{ name: 'email', label: 'Email address', type: 'email', required: true, maxLength: 160, autocomplete: 'email' }],
  },
};

export const consentText =
  'I agree that DAIDAITO Development Foundation may store and use these details to respond to my enquiry, as described in the privacy notice.';
