import { IconArrowUpRight, IconBrandGithubFilled } from "@tabler/icons-react";

interface Props {
    links: {
        website?: string;
        repository?: string;
        demo?: string;
    };
}

export default function ProjectMainButtons({ links }: Props) {
    const anchorClasses =
        "text-base rounded-full px-6 py-4 flex items-center justify-center gap-2.5";

    const anchorPrimaryClasses = "bg-black text-white flex-1";
    const anchorSecondaryClasses = "border border-black/20";

    return (
        <div className="flex items-center gap-2 mt-4">
            {links.website && (
                <a
                    href={links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${anchorClasses} ${anchorSecondaryClasses}`}
                >
                    <span>Ver página</span>
                    <IconArrowUpRight size={18} />
                </a>
            )}

            {links.repository && (
                <a
                    href={links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${anchorClasses} ${anchorPrimaryClasses}`}
                >
                    <IconBrandGithubFilled size={18} />
                    <span>Código fuente</span>
                </a>
            )}
        </div>
    );
}
