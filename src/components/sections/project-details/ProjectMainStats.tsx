import type { ProjectStats } from "../../../types/projectStats";

interface Props {
    stats: ProjectStats;
    lastUpdate: string | null;
}

export default function ProjectMainStats({ stats, lastUpdate }: Props) {
    const items = [
        { label: "Lanzamiento", value: stats.releaseDate, type: "text" },
        {
            label: "Última actualización",
            value: lastUpdate
                ? new Intl.DateTimeFormat("es-AR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                  }).format(new Date(lastUpdate))
                : undefined,
            type: "text",
        },
        { label: "Usuarios", value: stats.users, type: "text" },
        { label: "Idiomas", value: stats.languages, type: "languages" },
    ].filter((item) => item.value);

    return (
        <div className="bg-[color-mix(in_srgb,var(--accent-color),white_60%)] px-6 py-4 rounded-2xl flex flex-col gap-2">
            <span className="font-medium text-lg">Estadísticas</span>

            <div className="grid grid-cols-2 gap-y-4">
                {items.map((item) => (
                    <div key={item.label} className="flex flex-col">
                        <span className="font-thin text-sm">{item.label}</span>

                        {Array.isArray(item.value) ? (
                            <div className="flex items-center gap-2">
                                {item.value.map((language) => (
                                    <img
                                        key={language.id}
                                        src={`https://flagcdn.com/${language.id}.svg`}
                                        alt={language.label}
                                        title={language.label}
                                        className="w-8 h-5 object-cover rounded-md border border-black"
                                    />
                                ))}
                            </div>
                        ) : (
                            <span className="font-medium tracking-tight">
                                {item.value}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
