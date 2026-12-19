export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  role: string;
  technologies: string[];
  featured: boolean;
  status: 'completed' | 'in-progress' | 'concept';
}

export const projects: Project[] = [
  {
    id: 'voice-ai-platform',
    slug: 'voice-ai-platform',
    title: 'Voice AI Configuration & Testing Platform',
    description:
      'An internal platform for configuring, testing and versioning voice AI workflows, built from scratch at Arrowhead AI.',
    role: 'Founding Engineer · Sole Frontend Engineer',
    technologies: ['React', 'TypeScript', 'React Query', 'WebRTC'],
    featured: true,
    status: 'completed',
  },
  {
    id: 'within',
    slug: 'within',
    title: 'Within',
    description:
      'A cycle-aware wellness companion that brings cycle tracking, daily symptom check-ins and practical wellbeing suggestions together, helping people understand their cycle and make sense of how they feel each day.',
    role: 'Independent project',
    technologies: ['React', 'TypeScript', 'IndexedDB (Dexie)', 'Vitest'],
    featured: true,
    status: 'in-progress',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
