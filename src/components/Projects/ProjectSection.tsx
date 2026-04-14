import type { ProjectSectionProps } from './types';
import { ProjectCard } from './ProjectCard';

export function ProjectSection({ projects, title = 'My Projects' }: ProjectSectionProps) {
  return (
    <section
      id="projects"
      className="relative px-4 py-16 sm:px-6 sm:py-24 lg:py-24 bg-background dark:bg-background-dark"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground dark:text-foreground-dark mb-12 text-center">
          {title}
        </h2>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12">
            <p className="text-muted-foreground dark:text-muted-foreground-dark text-lg">
              暂无项目
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
