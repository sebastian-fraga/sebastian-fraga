import { IconArrowsDiagonal } from "@tabler/icons-react";
import { useState } from "react";
import ProjectGalleryRow from "./ProjectGalleryRow";

export interface Screenshot {
    file: string;
    label: string;
}

interface Props {
    projectId: string;
    screenshots: Screenshot[];
}

export default function ProjectGallery({ projectId, screenshots }: Props) {
    const [activeIndex, setActiveIndex] = useState(0);

    if (screenshots.length === 0) return null;

    const basePath = `/images/projects/${projectId}/screenshots`;
    const active = screenshots[activeIndex];

    return (
        <div className="flex flex-col gap-4 mt-6">
            <figure className="flex flex-col gap-3 p-10 bg-slate-200 rounded-4xl relative group cursor-zoom-in shadow-md w-full h-100 justify-center">
                <img
                    key={active.file}
                    src={`${basePath}/${active.file}`}
                    alt={active.label}
                    className="w-full object-contain drop-shadow-xl drop-shadow-black/70 rounded-md"
                />
                <button className="absolute bottom-4 right-4 text-white/70 bg-black/70 rounded-full p-0.5 group-hover:text-white group-hover:bg-black transition cursor-pointer">
                    <IconArrowsDiagonal className="p-1.5" size={30} />
                </button>
            </figure>

            <ProjectGalleryRow
                basePath={basePath}
                screenshots={screenshots}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
            />
        </div>
    );
}
