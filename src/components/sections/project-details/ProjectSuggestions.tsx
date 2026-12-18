export interface SuggestedProject {
    id: string;
    name: string;
}

interface Props {
    projects: SuggestedProject[];
}

export default function ProjectSuggestions({ projects }: Props) {
    if (projects.length === 0) return null;

    return (
        <div className="flex flex-col gap-4">
            <p className="font-bold tracking-tight">Explora otros proyectos:</p>

            <ul className="grid grid-cols-3 gap-4">
                {projects.map((project) => (
                    <li key={project.id}>
                        <a
                            href={`/projects/${project.id}`}
                            className="group flex flex-col gap-2"
                        >
                            <div className="flex aspect-video items-center justify-center rounded-2xl bg-slate-200 transition group-hover:ring-2">
                                <img
                                    src={`/images/projects/${project.id}/icon.webp`}
                                    alt=""
                                    loading="lazy"
                                    className="size-14 rounded-xl object-contain transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
                                {project.name}
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
