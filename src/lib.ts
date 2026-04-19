export default function trimToLimit(str: string, maxLength: number = 400): string {
    if (str.length <= maxLength) return str;

    let trimmed = str.slice(0, maxLength);
    let lastSpace = trimmed.lastIndexOf(" ");

    if (lastSpace === -1) return trimmed + "...";

    return trimmed.slice(0, lastSpace) + "...";
}

const coverImages = import.meta.glob<{ default: ImageMetadata }>(
    "./assets/covers/*.webp",
    { eager: true },
);

const coverImageMap = Object.fromEntries(
    Object.entries(coverImages).map(([path, module]) => {
        const fileName = path
            .split("/")
            .pop()
            ?.replace(/\.webp$/, "");

        if (!fileName) throw new Error(`Invalid cover image path: ${path}`);

        return [fileName, module.default];
    }),
) as Record<string, ImageMetadata>;

export const getCoverImage = (edition: string | number) => {
    const coverImage = coverImageMap[String(edition)];

    if (!coverImage) {
        throw new Error(`Missing cover image for edition ${edition}`);
    }

    return coverImage;
};

export const a4 = { width: 595, height: 842 };