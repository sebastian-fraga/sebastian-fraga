import { formatRelativeDate } from "../../../lib/github";
import type { ProjectStats } from "../../../types/projectStats";

interface Props {
    stats: ProjectStats;
    lastUpdate: string | null;
}

export default function ProjectMainStats({ stats, lastUpdate }: Props) {
    const items = [
        { label: "Lanzamiento", value: stats.releaseDate },
        {
            label: "Última actualización",
            value: lastUpdate ? formatRelativeDate(lastUpdate) : undefined,
        },
        { label: "Usuarios mensuales", value: stats.users },
        { label: "Idiomas", value: stats.languages },
    ].filter((item) =>
        Array.isArray(item.value)
            ? item.value.length > 0
            : item.value != null && item.value !== "",
    );

    if (items.length === 0) return null;

    return (
        <div className="bg-[color-mix(in_srgb,var(--accent-color),white_60%)] px-6 py-4 rounded-2xl flex flex-col gap-4 shadow-xl">
            <h3 className="font-medium text-xl">Estadísticas</h3>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-6">
                {items.map((item) => (
                    <div key={item.label} className="flex flex-col">
                        <dt className="font-light text-sm">{item.label}</dt>

                        <dd className="font-medium tracking-tight">
                            {Array.isArray(item.value) ? (
                                <ul className="flex flex-wrap items-center gap-2">
                                    {item.value.map((language) => (
                                        <li key={language.id}>
                                            <img
                                                src={`https://flagcdn.com/${language.id}.svg`}
                                                alt={language.label}
                                                title={language.label}
                                                width={36}
                                                height={24}
                                                className="w-9 h-6 object-cover rounded-sm border border-black"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                item.value
                            )}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
