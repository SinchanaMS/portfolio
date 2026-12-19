export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
  // Flag for content that needs verification
  needsVerification?: boolean;
}

export const experience: Experience[] = [
  {
    id: 'arrowhead',
    company: 'Arrowhead AI',
    role: 'Software Engineer · Founding Engineer',
    period: 'Mar 2025 – Oct 2026',
    description:
      'Founding engineer and sole frontend engineer. Built the internal platform used by 30 engineers to configure, test, version and deploy voice AI workflows, and owned the company website.',
    highlights: [
      'Built a structured configuration editor for authoring, versioning and deploying voice AI workflows, supporting a platform used across 60–80 live campaigns, handling ~10L calls per day',
      'Designed and built a visual scenario-exploration interface using node-based graphs, representing possible conversation paths derived from call recordings and helping engineers understand scenarios before designing campaign workflows',
      'Built customer-facing analytics with interactive visualisations of call volumes, duration distributions and campaign performance across daily, weekly and monthly periods, owning API integration, data transformation and chart interactions',
      'Integrated embedded Metabase analytics into the customer-facing dashboard, alongside call auditing, audio playback and journey tracking',
      'Built region-aware frontend behaviour to support multiple deployment regions, including API routing and session handling',
      'Integrated frontend role-based access controls, enabling self-service access management for hundreds of users',
      'Built browser-based real-time voice testing using WebRTC, with live transcripts and event activity',
      'Worked across frontend and backend boundaries, integrating REST APIs and contributing to backend functionality using Python and FastAPI',
      'Built the company website with Next.js 15, including a live AI demo, achieving a Lighthouse performance score of approximately 90',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Zustand',
      'React Query',
      'Next.js',
      'WebRTC',
      'WebSockets',
      'Python',
      'FastAPI',
      'AWS',
    ],
    needsVerification: false,
  },
  {
    id: 'zeda',
    company: 'Zeda.io',
    role: 'Software Development Engineer',
    period: 'Aug 2022 – Dec 2024',
    description:
      'Built and maintained product experiences for an AI-powered product discovery platform using React, TypeScript and Redux, contributing across frontend development and backend integrations.',
    highlights: [
      'Owned authentication and onboarding workflows, handling complex user journeys and edge cases',
      'Improved application performance, reducing load times by 20% and unnecessary re-renders by 30%',
      'Built integrations with Google Workspace, Slack, Jira, Intercom, HubSpot, Salesforce and Gong',
      'Contributed to Node.js and Express backend services supporting integrations and platform functionality',
      'Developed reusable design-system components using React, TypeScript, Styled Components and Storybook',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Redux',
      'Styled Components',
      'Storybook',
      'Node.js',
      'Express.js',
    ],
    needsVerification: false,
  },
  {
    id: 'infosys',
    company: 'Infosys',
    role: 'System Engineer',
    period: 'Jul 2018 – May 2022',
    description:
      'Automated workflows and built monitoring solutions for operational visibility.',
    highlights: [
      'Automated service-account management workflows, reducing manual effort by 80%',
      'Built monitoring dashboards using Splunk and Power BI for operational visibility',
    ],
    technologies: [
      'Splunk',
      'Power BI',
      'Automation',
    ],
    needsVerification: false,
  },
];
