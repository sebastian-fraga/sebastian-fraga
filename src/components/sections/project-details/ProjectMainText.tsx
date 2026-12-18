import type { CollectionEntry } from "astro:content";

interface Props {
    project: CollectionEntry<"projects">;
}

export default function ProjectMainText({ project }: Props) {
    const { title, description } = project.data;
    const PROJECT_PATH = `/images/projects/${project.id}`;
    const ICON_URL = `${PROJECT_PATH}/icon.webp`;

    return (
        <div className="flex flex-col gap-6 mt-20">
            <div className="items-center flex gap-4">
                <img className="rounded-xl size-12 shrink-0" src={ICON_URL} alt={`Icono de ${project.data.title}`} />
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
                    {title}
                </h1>
            </div>
            <p className="text-slate-800/85 text-lg max-w-prose text-pretty">
                {description}
            </p>
        </div>
    );
}
