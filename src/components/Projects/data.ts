import type { Project } from './types';

export const projects: Project[] = [
  {
    id: '1',
    name: 'E-Commerce Platform',
    screenshot: 'https://picsum.photos/seed/project1/600/400',
    description: 'A modern full-stack e-commerce platform with React and Node.js, featuring real-time inventory management and secure payment processing.',
    githubUrl: 'https://github.com/username/ecommerce-platform',
  },
  {
    id: '2',
    name: 'Task Management App',
    screenshot: 'https://picsum.photos/seed/project2/600/400',
    description: 'Collaborative task management application with drag-and-drop kanban boards, real-time updates, and team collaboration features.',
    githubUrl: 'https://github.com/username/task-manager',
  },
  {
    id: '3',
    name: 'Weather Dashboard',
    screenshot: 'https://picsum.photos/seed/project3/600/400',
    description: 'Beautiful weather dashboard with interactive charts, location-based forecasts, and severe weather alerts integration.',
    githubUrl: 'https://github.com/username/weather-dashboard',
  },
  {
    id: '4',
    name: 'Portfolio Generator',
    screenshot: 'https://picsum.photos/seed/project4/600/400',
    description: 'CLI tool that generates personalized portfolio websites from a simple JSON configuration, with multiple themes and templates.',
    githubUrl: 'https://github.com/username/portfolio-generator',
  },
];
