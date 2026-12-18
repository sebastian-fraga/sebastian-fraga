import { techIcons } from "../../../icons/tech-stack";

export function getTechIcon(label: string) {
    const iconName = label.toLowerCase().replace(/[.\s]/g, "");

    return techIcons[iconName];
}
