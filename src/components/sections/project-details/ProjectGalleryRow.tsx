import type { Screenshot } from "./ProjectGallery";

interface Props {
    basePath: string;
    screenshots: Screenshot[];
    activeIndex: number;
    onSelect: (index: number) => void;
}

export default function ProjectGalleryRow({
    basePath,
    screenshots,
    activeIndex,
    onSelect,
}: Props) {
    const active = screenshots[activeIndex];
    return (
        <div className="flex flex-col">
            <div className="flex w-full gap-2.5 overflow-x-auto p-1 projects-scroll">
                {screenshots.map((shot, index) => {
                    const isActive = index === activeIndex;

                    return (
                        <button
                            key={shot.file}
                            type="button"
                            onClick={() => onSelect(index)}
                            aria-label={shot.label}
                            aria-current={isActive}
                            className={`w-18 h-14 overflow-hidden rounded-xl ring-2 transition-opacity cursor-pointer shadow-md shadow-black/10 ${
                                isActive
                                    ? "ring-black"
                                    : "ring-transparent"
                            }`}
                        >
                            <img
                                src={`${basePath}/${shot.file}`}
                                alt=""
                                loading="lazy"
                                className="w-full h-full object-cover p-2 bg-[color-mix(in_srgb,var(--color-gray-500),white_70%)] drop-shadow-2xl"
                            />
                        </button>
                    );
                })}
            </div>

            <figcaption className="mt-3 text-sm text-slate-800">
                {active.label}
            </figcaption>
        </div>
    );
}
