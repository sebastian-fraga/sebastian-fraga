export async function getLastUpdate(repository?: string) {
    if (!repository) {
        console.log("Repository URL missing");
        return null;
    }

    const match = repository.match(/github\.com\/([^/]+\/[^/]+)/);

    if (!match) {
        console.log("Invalid repository URL:", repository);
        return null;
    }

    const repo = match[1].replace(/\.git$/, "");

    console.log("Repository:", repo);

    const response = await fetch(
        `https://api.github.com/repos/${repo}/commits?per_page=1`,
        {
            headers: {
                Authorization: `Bearer ${import.meta.env.GITHUB_TOKEN}`,
                Accept: "application/vnd.github+json",
            },
        },
    );

    console.log("GitHub status:", response.status);

    if (!response.ok) {
        console.log("GitHub error:", await response.text());
        return null;
    }

    const commits = await response.json();

    console.log("Commit date:", commits[0]?.commit?.committer?.date);

    return commits[0]?.commit?.committer?.date ?? null;
}

export function formatRelativeDate(date: string) {
    const elapsed = Date.now() - new Date(date).getTime();

    const units = [
        { unit: "year", ms: 31_536_000_000 },
        { unit: "month", ms: 2_592_000_000 },
        { unit: "day", ms: 86_400_000 },
        { unit: "hour", ms: 3_600_000 },
        { unit: "minute", ms: 60_000 },
        { unit: "second", ms: 1_000 },
    ] as const;

    const formatter = new Intl.RelativeTimeFormat("es", {
        numeric: "auto",
    });

    const { unit, ms } = units.find(({ ms }) => elapsed >= ms) ?? units[5];

    return formatter.format(-Math.floor(elapsed / ms), unit);
}
