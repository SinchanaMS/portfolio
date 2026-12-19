export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Next.js',
      'Redux',
      'Zustand',
      'React Query',
      'AG Grid',
      'Storybook',
      'Tailwind CSS',
      'Styled Components',
    ],
  },
  {
    id: 'backend-data',
    name: 'Backend & Data',
    skills: [
      'Python',
      'FastAPI',
      'Node.js',
      'Express.js',
      'REST APIs',
      'PostgreSQL',
      'SQL',
      'Amazon Athena',
      'Metabase',
    ],
  },
  {
    id: 'cloud-realtime',
    name: 'Cloud & Real-time',
    skills: [
      'AWS (S3, CloudFront, AppConfig)',
      'WebSockets',
      'Server-Sent Events (SSE)',
      'WebRTC',
      'Sentry',
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    skills: [
      'Frontend Architecture',
      'API Integration',
      'RBAC',
      'Multi-tenant Systems',
      'Responsive Design',
      'SEO',
      'Performance Optimization',
      'Data Visualisation',
    ],
  },
];
