import type { CollectionEntry } from "astro:content";

interface ProjectBreadcrumbsProps {
    project: CollectionEntry<"projects">;
}

export default function ProjectBreadcrumbs({
    project,
}: ProjectBreadcrumbsProps) {
    return (
        <div className="text-lg text-slate-900/70 flex items-center gap-1 tracking-tight">
            <span>proyectos</span>
            <span>/</span>
            <span>{project.data.title}</span>
        </div>
    );
}
