export default function trimToLimit(str: string, maxLength: number = 400): string {
    if (str.length <= maxLength) return str;

    let trimmed = str.slice(0, maxLength);
    let lastSpace = trimmed.lastIndexOf(" ");

    if (lastSpace === -1) return trimmed + "...";

    return trimmed.slice(0, lastSpace) + "...";
}