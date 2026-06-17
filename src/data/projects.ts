export interface Project {
  title: string;
  description: string;
  link?: string;
  github?: string;
  tags?: string[];
}

// TODO: Replace with your actual projects
export const projects: Project[] = [
  {
    title: 'Example Project',
    description: 'Replace this with a real project. Keep descriptions punchy — one or two sentences.',
    github: 'https://github.com/yourusername/project',
    tags: ['Python', 'ML'],
  },
  {
    title: 'Another Project',
    description: 'A second example project card. Add as many as you want.',
    github: 'https://github.com/yourusername/other-project',
    link: 'https://example.com',
    tags: ['TypeScript', 'Node.js'],
  },
];
