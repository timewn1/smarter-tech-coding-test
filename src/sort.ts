export function sort(
    width: number,
    height: number,
    length: number,
    mass: number
): "STANDARD" | "SPECIAL" | "REJECTED" {
    const volume = width * height * length;

    const bulky =
        volume >= 1_000_000 ||
        width >= 150 ||
        height >= 150 ||
        length >= 150;

    const heavy = mass >= 20;

    if (bulky && heavy) return "REJECTED";
    if (bulky || heavy) return "SPECIAL";
    return "STANDARD";
}
