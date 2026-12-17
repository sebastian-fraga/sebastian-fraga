const DARK_TEXT_THRESHOLD = 0.4;

function toLinear(channel: number) {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function getLuminance(hex: string) {
    const value = hex.replace("#", "");
    const r = parseInt(value.slice(0, 2), 16);
    const g = parseInt(value.slice(2, 4), 16);
    const b = parseInt(value.slice(4, 6), 16);

    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getReadableTextColor(backgroundHex: string) {
    return getLuminance(backgroundHex) > DARK_TEXT_THRESHOLD ? "#000" : "#fff";
}
