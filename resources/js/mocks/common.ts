import type { Localized } from '@/i18n';

/**
 * Shared mock vocabulary used across screens. Values are taken from the
 * Figma design; the reference "today" of the mock data is 24 May 2025.
 */
export const TODAY = '2025-05-24';

export const governorates = {
    baghdad: { ar: 'بغداد', en: 'Baghdad' },
    basra: { ar: 'البصرة', en: 'Basra' },
    nineveh: { ar: 'نينوى', en: 'Nineveh' },
    erbil: { ar: 'أربيل', en: 'Erbil' },
    other: { ar: 'أخرى', en: 'Other' },
    erbilAndOther: { ar: 'أربيل وأخرى', en: 'Erbil & other' },
} satisfies Record<string, Localized>;

/** Channels a record can come from. */
export const sources = {
    mawqif: { ar: 'مَوقِف', en: 'Mawqif' },
    website: { ar: 'الموقع', en: 'Website' },
    companiesPortal: { ar: 'لوحة الشركات', en: 'Companies portal' },
    garajy: { ar: 'كراجي', en: 'Garajy' },
} satisfies Record<string, Localized>;
