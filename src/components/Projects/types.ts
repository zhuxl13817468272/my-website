export interface Project {
  id: string;
  name: string;
  screenshot: string;
  description: string;
  githubUrl: string;
}

export interface ProjectCardProps {
  project: Project;
}

export interface ProjectSectionProps {
  projects: Project[];
  title?: string;
}
