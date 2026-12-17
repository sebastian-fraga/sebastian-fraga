import type { CollectionEntry } from "astro:content";

interface ProjectBreadcrumbsProps {
    project: CollectionEntry<"projects">;
}

export default function ProjectMainText({ project }: ProjectBreadcrumbsProps) {
    return (
        <div className="flex flex-col gap-4 mt-20">
            <h2 className="text-5xl font-bold tracking-tight">
                {project.data.title}
            </h2>
            <p className="text-slate-700 text-lg max-w-prose">{project.data.description}</p>
        </div>
    );
}
