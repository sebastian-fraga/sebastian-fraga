import { useState } from "react";
import { techIcons } from "../../icons/tech-stack";
import { MAX_STACK_CHIPS, STACK_CHIPS_STEP } from "./constants/constants";

interface Props {
    stack: string[];
}

const chipClass =
    "flex items-center gap-1.5 rounded-md border border-black/10 px-2 py-1 text-sm";
const secondaryChipClass = "bg-black/75 text-white cursor-pointer hover:bg-black transition";

export default function ProjectStack({ stack }: Props) {
    const [visibleCount, setVisibleCount] = useState(MAX_STACK_CHIPS);

    if (stack.length === 0) return null;

    const visible = stack.slice(0, visibleCount);
    const hiddenCount = stack.length - visible.length;

    return (
        <ul aria-label="Tecnologías" className="flex flex-wrap gap-2 max-w-120">
            {visible.map((label) => {
                const iconName = label.toLowerCase().replace(/[.\s]/g, "");
                const Icon = techIcons[iconName];

                return (
                    <li key={label} className={chipClass}>
                        {Icon && <Icon className="size-4" aria-hidden="true" />}
                        {label}
                    </li>
                );
            })}

            {hiddenCount > 0 && (
                <li>
                    <button
                        type="button"
                        onClick={() =>
                            setVisibleCount((count) => count + STACK_CHIPS_STEP)
                        }
                        aria-label={`Mostrar ${Math.min(STACK_CHIPS_STEP, hiddenCount)} tecnologías más`}
                        className={`${chipClass} ${secondaryChipClass}`}
                    >
                        +{hiddenCount}
                    </button>
                </li>
            )}
        </ul>
    );
}
