/**
 * Verified certificates provided by Hafiz Rabi-Us-Saim.
 * Sorted from most recent / relevant to earliest.
 *
 * PRIVACY NOTICE:
 * Certificates marked `sensitive: true` contain personal identification details
 * (CNIC / B-Form number and/or parent name). Review and redact those fields
 * on the PDF files before publishing to a public production server.
 */
export const CERTIFICATES = [
  {
    id: 'qalam-web-development',
    title: 'Web Development Training Program',
    issuer: 'Qalam',
    date: 'August 9, 2026',
    category: 'Web Development',
    technology: 'Full Stack Web Development',
    credentialId: null,
    verifyUrl: null,
    fileUrl: '/certificates/qalam-web-development.pdf',
    fileName: 'Qalam-Web-Development-Certificate.pdf',
    fileType: 'pdf',
    sensitive: false,
    sensitiveReason: null,
  },
  {
    id: 'it-specialist-javascript',
    title: 'Information Technology Specialist — JavaScript',
    issuer: 'Certiport / Pearson VUE · CertNexus',
    date: 'August 25, 2025',
    category: 'Programming',
    technology: 'JavaScript',
    credentialId: 'wMhuu-FaSd',
    verifyUrl: 'https://verify.certiport.com',
    fileUrl: '/certificates/it-specialist-javascript.pdf',
    fileName: 'IT-Specialist-JavaScript-Certificate.pdf',
    fileType: 'pdf',
    sensitive: false,
    sensitiveReason: null,
  },
  {
    id: 'navttc-full-stack-development',
    title: 'Full Stack Development (A+ Grade)',
    issuer: 'NAVTTC — Prime Minister’s Youth Skills Development Program',
    date: 'July 24, 2025',
    category: 'Web Development',
    technology: 'Full Stack Development',
    credentialId: 'Sr. No. 0111514 · Reg. P-25-928219',
    verifyUrl: null,
    fileUrl: '/certificates/navttc-full-stack-development.pdf',
    fileName: 'NAVTTC-Full-Stack-Development-Certificate.pdf',
    fileType: 'pdf',
    sensitive: true,
    sensitiveReason: 'Contains CNIC number and father’s name — redact before public deployment.',
  },
  {
    id: 'pftp-artificial-intelligence',
    title: 'Artificial Intelligence (3-Month Program)',
    issuer: 'PFTP — Professional Freelancing Training Program',
    date: 'March 8, 2025',
    category: 'Artificial Intelligence',
    technology: 'Artificial Intelligence',
    credentialId: 'Reg. 4324-73465718 · Sr. B21005673',
    verifyUrl: null,
    fileUrl: '/certificates/pftp-artificial-intelligence.pdf',
    fileName: 'PFTP-Artificial-Intelligence-Certificate.pdf',
    fileType: 'pdf',
    sensitive: true,
    sensitiveReason: 'Contains CNIC / B-Form number — redact before public deployment.',
  },
];

export const CERTIFICATE_CATEGORIES = [
  'All Certificates',
  'Web Development',
  'Programming',
  'Artificial Intelligence',
  'Professional Skills',
  'Other Certifications',
];
