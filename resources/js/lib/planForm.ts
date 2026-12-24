export function normalizePlanNumber(input: string): string {
    return input
        .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
        .replace(/٬/g, ',')
        .replace(/٫/g, '.')
        .trim();
}
export function planNumber(input: string, percentage = false): number | null {
    const normalized = normalizePlanNumber(input);
    if (
        !(
            percentage ? /^\d+(?:\.\d{1,2})?$/ : /^(?:\d+|\d{1,3}(?:,\d{3})+)$/
        ).test(normalized)
    )
        return null;
    const value = Number(normalized.replace(/,/g, ''));
    return percentage
        ? value >= 0 && value <= 100
            ? value
            : null
        : Number.isSafeInteger(value) && value > 0
          ? value
          : null;
}
export function planEstimate(rate: string) {
    const percentage = planNumber(rate, true);
    if (percentage === null) return null;
    const commission = Math.round((10000 * percentage) / 100);
    return { payment: 10000, commission, net: 10000 - commission };
}
