export type CareerRole = {
  id: string;
  title: string;
  location: string;
  type: string;
  experience: string;
  department: string;
  summary: string;
  overview: string[];
  responsibilities: string[];
  expectations: string[];
  niceToHave: string[];
  compensation: string;
  whyItMatters: string;
  applyEmail: string;
};

export const careerRoles: CareerRole[] = [
  {
    id: 'senior-salesforce-revenue-architect',
    title: 'Senior Salesforce Revenue Architect',
    location: 'Remote (US)',
    type: 'Full-Time',
    experience: '5+ Years',
    department: 'Enterprise CRM & RevOps Transformation',
    summary: 'Lead architecture for complex Salesforce programs focused on forecast accuracy, pipeline governance, and scalable revenue operations.',
    overview: [
      'This role focuses on architecting and implementing enterprise Salesforce systems that improve revenue predictability and operational efficiency.',
      'You will partner with client executives and delivery teams to design governance-first CRM foundations across data, automation, and integration.'
    ],
    responsibilities: [
      'Design CRM data models and automation frameworks for complex B2B sales workflows.',
      'Lead discovery workshops and translate business requirements into architecture decisions.',
      'Architect integrations with ERP, marketing automation, and data platforms.',
      'Oversee controlled deployment planning, release governance, and risk mitigation.',
      'Mentor engineers and enforce architecture quality standards across delivery.'
    ],
    expectations: [
      '5+ years in Salesforce architecture roles across enterprise or mid-market programs.',
      'Experience designing systems for complex B2B sales processes and multi-team operations.',
      'Strong data modeling, integration design, and platform governance background.',
      'Ability to communicate clearly with leadership, operators, and technical teams.',
      'High standards for quality, accountability, and delivery discipline.'
    ],
    niceToHave: [
      'Salesforce certifications (System Architect, Application Architect, or equivalent).',
      'Experience in manufacturing or B2B SaaS revenue operations.',
      'Exposure to analytics platforms and executive KPI dashboard design.'
    ],
    compensation: 'Competitive compensation aligned with enterprise delivery experience, plus performance-based growth milestones.',
    whyItMatters: 'You will directly impact how enterprise clients manage revenue operations, forecast risk, and scale GTM execution with control.',
    applyEmail: 'careers@babultech.com'
  },
  {
    id: 'principal-revenue-platform-engineer',
    title: 'Principal Revenue Platform Engineer',
    location: 'Remote (US) / Hybrid',
    type: 'Full-Time',
    experience: '6+ Years',
    department: 'Revenue Platform Engineering',
    summary: 'Build and harden integrations and application layers that connect CRM, ERP, and marketing systems in enterprise environments.',
    overview: [
      'This role owns technical execution for revenue-critical platform architecture across services, integrations, and deployment pipelines.',
      'You will help clients replace fragile workflows with resilient systems that support operational scale.'
    ],
    responsibilities: [
      'Design service architecture for integration-heavy revenue systems.',
      'Implement reliable data synchronization and error-handling strategies.',
      'Build deployment and observability standards for production stability.',
      'Lead technical design reviews and architectural decision records.',
      'Coach team members on platform quality and maintainability standards.'
    ],
    expectations: [
      '6+ years in backend or full-stack engineering with architecture ownership.',
      'Proven experience with API-first systems and enterprise integrations.',
      'Strong understanding of system reliability, monitoring, and release discipline.',
      'Ability to drive technical decisions with business outcomes in mind.',
      'Consistent ownership and accountability under delivery pressure.'
    ],
    niceToHave: [
      'Experience with Salesforce APIs, middleware platforms, or iPaaS tooling.',
      'Hands-on cloud infrastructure delivery (AWS/Azure).',
      'Experience in regulated or compliance-heavy delivery environments.'
    ],
    compensation: 'Competitive base + performance incentives based on delivery quality, leadership impact, and client outcomes.',
    whyItMatters: 'You will define infrastructure quality for systems that directly influence pipeline velocity, forecasting trust, and revenue execution.',
    applyEmail: 'careers@babultech.com'
  },
  {
    id: 'revops-implementation-consultant',
    title: 'RevOps Implementation Consultant',
    location: 'Remote (US)',
    type: 'Contract to Full-Time',
    experience: '4+ Years',
    department: 'Revenue Operations Consulting',
    summary: 'Bridge business process and system design to deliver measurable gains in pipeline operations and reporting quality.',
    overview: [
      'This role sits at the intersection of consulting and systems delivery, translating operating models into executable platform plans.',
      'You will run client-facing workstreams that connect process, governance, and technology decisions.'
    ],
    responsibilities: [
      'Run discovery sessions to map current-state and target-state revenue workflows.',
      'Define implementation backlogs with architecture and governance priorities.',
      'Coordinate with architects and engineers to deliver milestone-based releases.',
      'Support stakeholder communication and executive status updates.',
      'Track KPI impact and adoption signals post-deployment.'
    ],
    expectations: [
      '4+ years in RevOps, CRM consulting, or systems implementation roles.',
      'Strong understanding of B2B funnel design and cross-functional process dependencies.',
      'Ability to document clearly and drive execution across technical/non-technical teams.',
      'Comfort presenting to directors and VP-level stakeholders.',
      'Bias for measurable outcomes and disciplined follow-through.'
    ],
    niceToHave: [
      'Experience with Salesforce, HubSpot, or enterprise CRM administration.',
      'Exposure to BI/reporting tools and funnel analytics.',
      'Consulting delivery experience in agency or professional services settings.'
    ],
    compensation: 'Role-based compensation with transparent progression tied to delivery outcomes and client impact.',
    whyItMatters: 'You will shape how client teams operationalize growth by aligning systems design with revenue execution reality.',
    applyEmail: 'careers@babultech.com'
  }
];

export const hiringValues = [
  'Ownership Over Excuses',
  'Architecture Before Code',
  'Clarity Over Complexity',
  'Performance as a Standard',
  'Client Outcomes Over Ego'
];

export const sixMonthSuccess = [
  'Lead your first architecture review with a client delivery squad.',
  'Ship at least one production deployment with governance checkpoints.',
  'Present KPI impact and system risks to a client executive stakeholder.'
];
