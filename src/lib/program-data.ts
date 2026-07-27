/**
 * Central program content, sourced from the brochure
 * "M.S. Data Science (IITC x MU) - 11 Feb, 2026" (text-extracted + verified
 * against a page-by-page visual check) plus direct confirmation from edept
 * on specific figures. Every field that is still unconfirmed is marked TODO
 * — do not remove a TODO without a verified source.
 *
 * OPEN ITEM: the brochure's own cover banner states "6 months in India",
 * with no total program length stated anywhere in the document. The
 * original project brief said "18 months total". This is unresolved --
 * copy below uses the confirmed "6 months in India" phase language and
 * avoids asserting a specific total until edept confirms it.
 */

export const program = {
  name: 'Master of Science in Data Science',
  shortName: 'M.S. Data Science',
  tagline: 'A Dual-Degree Global Programme',
  banner: 'Save Cost | Earn a U.S. STEM Degree', // brochure banner minus the unconfirmed total-duration claim
  partners: {
    deliveryPartner: 'edept',
    indiaUniversity: 'Mahindra University',
    usUniversity: 'Illinois Institute of Technology, Chicago (Illinois Tech / IIT Chicago)',
  },
  // TODO: confirm total program length with edept (brochure states only the
  // India-phase length below; no total is printed in the source document).
  durationMonths: null as number | null,
  structure: [
    {
      phase: 'Study Phase — India',
      duration: '6 months',
      location: 'Mahindra University (India)',
      description:
        'Foundational and applied Data Science coursework at Mahindra University, with continuous academic monitoring and mentoring.',
    },
    {
      phase: 'Study Phase — USA',
      // TODO: confirm exact duration of the US phase once total program length is confirmed.
      duration: 'TODO: confirm duration',
      location: 'Illinois Institute of Technology, Chicago',
      description:
        'Advanced MS Data Science coursework at IIT Chicago, including capstone and project-based learning, leading to a STEM-designated MS in Data Science.',
    },
  ],
  admissionJourney: [
    {
      step: 1,
      title: 'Application Submission',
      description:
        'Apply through Mahindra University with edept support by submitting academic, professional, and English-proficiency credentials.',
    },
    {
      step: 2,
      title: 'Academic Review & Eligibility',
      description:
        "Joint academic evaluation ensures alignment with IIT Chicago's MS Data Science prerequisites; bridging courses assigned if required.",
    },
    {
      step: 3,
      title: 'Conditional Offer',
      description:
        'Eligible students receive a conditional offer confirming India-phase admission and U.S. transfer requirements.',
    },
    {
      step: 4,
      title: 'Study Phase — India',
      description:
        'Complete foundational and applied coursework at Mahindra University with continuous academic monitoring and mentoring.',
    },
    {
      step: 5,
      title: 'U.S. Transition Preparation',
      description:
        'edept supports visa guidance, financial documentation, and pre-departure orientation for the U.S. phase.',
    },
    {
      step: 6,
      title: 'Study Phase — USA',
      description:
        'Begin advanced MS Data Science coursework at IIT Chicago, including capstone and project-based learning.',
    },
    {
      step: 7,
      title: 'Graduation',
      description:
        'Graduate with a STEM-designated MS in Data Science from Illinois Institute of Technology, Chicago.',
    },
  ],
  curriculum: {
    indiaTrack: {
      institution: 'Mahindra University',
      subtitle: 'Foundational & Applied Learning',
      modules: [
        'Programming for Data Science (Python)',
        'Statistics & Probability for Analytics',
        'Data Management & SQL',
        'Data Visualisation & Business Intelligence',
        'Introduction to Machine Learning',
        'Cloud & Data Infrastructure Fundamentals',
        'Applied Projects & Assessments',
      ],
    },
    usaTrack: {
      institution: 'Illinois Institute of Technology',
      subtitle: 'Master of Science in Data Science (STEM)',
      modules: [
        'Advanced Machine Learning',
        'Artificial Intelligence Foundations',
        'Big Data Analytics',
        'Data Engineering & High-Performance Computing',
        'Data Strategy & Governance',
        'Capstone Project / Master\u2019s Thesis',
        'Industry-Oriented Project Work',
      ],
    },
  },
  usps: [
    {
      title: 'Best value, without the price tag of a full overseas degree',
      description:
        'You pay U.S. costs only during the Illinois Tech, Chicago phase \u2014 studying in India first significantly reduces total tuition and living expenses versus a standalone U.S. master\u2019s.',
      icon: 'piggy-bank',
    },
    {
      title: 'Backed by U.S. News & World Report rankings',
      description:
        'Illinois Institute of Technology ranks #1 in Illinois and #22 in the U.S. for best salaries of graduates, #30 Best Value School, #94 in Best Graduate Schools for Computer Science, and #117 Best National University (U.S. News & World Report, 2025).',
      icon: 'award',
    },
    {
      title: 'Placement support in India & the US',
      description:
        'Career support and employer exposure are built into the program, with pathways spanning both Indian and U.S. employers \u2014 though, as with any program, placements are not guaranteed.',
      icon: 'briefcase',
    },
    {
      title: 'No GRE required',
      description:
        'Admission is based on your bachelor\u2019s degree, quantitative background, and programming knowledge \u2014 no GRE score required.',
      icon: 'check-circle',
    },
    {
      title: 'STEM OPT: up to 36 months of U.S. work authorization',
      description:
        'Graduates receive a STEM-designated MS in Data Science, qualifying for up to 36 months of Optional Practical Training (OPT) in the U.S.',
      icon: 'languages',
    },
    {
      title: 'Guided visa & transition process',
      description:
        'edept provides complete guidance for visas, interviews, financial documentation, and relocation ahead of the U.S. phase.',
      icon: 'plane',
    },
  ],
  admissions: {
    eligibility: [
      'Bachelor\u2019s degree in Engineering, Computer Science, Mathematics, Statistics, or related fields',
      'Strong quantitative background',
      'Programming knowledge (Python/C++/Java)',
    ],
    intakes: ['March 2026'],
    applicationUrl: import.meta.env.VITE_APPLY_URL || '#apply',
  },
  // Brochure page 11 stat callouts (Placements / Companies / Publications /
  // Awards). Read directly off the brochure page; edept to confirm exact
  // figures/definitions before publishing if these get updated.
  stats: [
    { value: '1500+', label: 'Placements' },
    { value: '400+', label: 'Companies' },
    { value: '1000+', label: 'Publications' },
    { value: '80+', label: 'Awards' },
  ],
  rankings: {
    source: 'U.S. News & World Report (2025)',
    items: [
      { value: '#1', label: 'in Illinois for the best salaries of graduates' },
      { value: '#22', label: 'in U.S. for the best salaries of graduates' },
      { value: '#30', label: 'Best Value School' },
      { value: '#94', label: 'Best Graduate Schools in Computer Science in the United States' },
      { value: '#117', label: 'Best National University' },
    ],
  },
  careers: {
    topRoles: [
      'Data Scientist',
      'Senior Data Analyst',
      'Machine Learning Engineer',
      'AI Engineer',
      'Business Analytics Manager',
      'Data Engineer',
      'Product & Growth Analyst',
      'Digital Transformation Analyst',
    ],
    hiringIndustries: [
      'Technology & Software',
      'Consulting',
      'Finance & FinTech',
      'Healthcare & Life Sciences',
      'Manufacturing & Industrial Analytics',
      'Startups & Innovation Labs',
    ],
  },
  faqs: [
    {
      q: 'What degree will I receive?',
      a: 'A Master of Science in Data Science (STEM) from Illinois Institute of Technology.',
    },
    {
      q: 'Does this program offer U.S. work opportunities?',
      a: 'Yes. STEM graduates are eligible for up to 36 months of OPT.',
    },
    {
      q: 'Is this better than a full MS abroad?',
      a: 'You save cost, ease the academic transition, and still earn a full U.S. degree.',
    },
    {
      q: 'Are placements guaranteed?',
      a: 'No program guarantees jobs. However, career support and employer exposure are integral parts of the program.',
    },
    {
      q: 'What if my visa is not approved?',
      a: 'Alternative academic pathways will be guided as per university and edept policies.',
    },
  ],
} as const;

export type ProgramData = typeof program;
