import { IconArrowLeft } from "@tabler/icons-react";
import type { CollectionEntry } from "astro:content";

interface ProjectBreadcrumbsProps {
    project: CollectionEntry<"projects">;
}

export default function ProjectBreadcrumbs({
    project,
}: ProjectBreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb" className="text-lg tracking-tight">
            <ol className="flex items-center gap-2 text-slate-900/60">
                <li className="flex items-center mr-1">
                    <a
                        href="/"
                        aria-label="Volver al inicio"
                        className="inline-block transition duration-300 hover:text-black hover:-translate-x-1"
                    >
                        <IconArrowLeft aria-hidden="true" />
                    </a>
                </li>

                <li>Proyectos</li>

                <li aria-hidden="true">/</li>

                <li
                    aria-current="page"
                    className="font-medium tracking-tighter text-slate-900/80"
                >
                    {project.data.title}
                </li>
            </ol>
        </nav>
    );
}
