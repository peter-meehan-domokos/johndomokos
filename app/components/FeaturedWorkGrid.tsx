import ProjectCard from "@/app/components/ProjectCard";
import type { FeaturedProject } from "@/lib/siteData";

type FeaturedWorkGridProps = {
  projects: FeaturedProject[];
};

export default function FeaturedWorkGrid({ projects }: FeaturedWorkGridProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between border-b border-zinc-300 pb-3">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Featured Work</h2>
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Recent Documentary Projects</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            category={project.category}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}
