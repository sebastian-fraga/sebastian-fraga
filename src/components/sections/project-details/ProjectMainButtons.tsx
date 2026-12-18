import { IconArrowUpRight, IconCode } from "@tabler/icons-react";

interface Props {
    links: {
        website?: string;
        repository?: string;
    };
}

const baseClasses =
    "group text-base rounded-full px-6 py-3.5 flex items-center justify-center gap-2.5 transition duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const primaryClasses = "bg-black text-white flex-1 hover:bg-black/80";
const secondaryClasses =
    "border border-black/20 hover:border-black/50 hover:bg-black/5";

export default function ProjectMainButtons({ links }: Props) {
    const { website, repository } = links;

    if (!website && !repository) return null;

    return (
        <div className="flex items-center gap-2 mt-2">
            {website && (
                <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${baseClasses} ${primaryClasses}`}
                >
                    <span>Ver página</span>
                    <IconArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                </a>
            )}

            {repository && (
                <a
                    href={repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${baseClasses} ${website ? secondaryClasses : primaryClasses}`}
                >
                    <IconCode size={18} aria-hidden="true" />
                    <span>Código fuente</span>
                </a>
            )}
        </div>
    );
}
