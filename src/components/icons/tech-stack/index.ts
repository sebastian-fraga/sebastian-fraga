const icons = import.meta.glob("./*.tsx", {
    eager: true,
    import: "default",
});

const techStack = [];

for (const [key, value] of Object.entries(icons)) {

    const icon = key.replace("./", "").replace(".tsx", "");

    techStack.push([icon, value]);
}

export const techIcons = Object.fromEntries(techStack);
