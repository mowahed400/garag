import type { Localized, TranslationKey } from '@/i18n';
import { governorates } from './common';

// Fuel station directory (31:1988), station details (31:2184), add fuel station (31:2380).

export const FUEL_KEYS = ['regular', 'premium', 'diesel', 'lpg', 'ev'] as const;
export type FuelKey = (typeof FUEL_KEYS)[number];

/** Full names (details, form) and the short list form (directory). */
export const fuelLabel: Record<FuelKey, TranslationKey> = {
    regular: 'fuel.regular',
    premium: 'fuel.premium',
    diesel: 'fuel.diesel',
    lpg: 'fuel.lpg',
    ev: 'fuel.ev',
};
export const fuelShortLabel: Record<FuelKey, TranslationKey> = {
    ...fuelLabel,
    diesel: 'fuel.dieselShort',
};

/** One day: opening hours, open all day, or closed. */
export type DayHours =
    | { mode: 'open'; open: string; close: string }
    | { mode: 'allDay' }
    | { mode: 'closed' };

/** Sat → Fri, as in the design's weekly table. */
export type WeekSchedule = DayHours[];

const week = (open: string, close: string, friday?: [string, string]) =>
    Array.from({ length: 7 }, (_, day): DayHours => {
        const [from, to] = day === 6 && friday ? friday : [open, close];

        return { mode: 'open', open: from, close: to };
    });

/**
 * The design's preview moment ("توقيت بغداد · السبت، ١٠:٣٠"): "open now"
 * and the KPIs are computed against it.
 */
export const PREVIEW = { day: 0, time: '10:30' };

export type StationSlug = 'mansour' | 'shatt' | 'mosul';
export type GovernorateKey = 'baghdad' | 'basra' | 'nineveh' | 'erbil';

export type FuelStation = {
    slug: StationSlug;
    id: string;
    name: Localized;
    governorate: GovernorateKey;
    area: Localized;
    street: Localized;
    /** Full address as written on the details screen. */
    address: Localized;
    fuels: FuelKey[];
    hours: WeekSchedule;
};

/**
 * محطة وقود المنصور is the designed details screen; الشط and الموصل reuse
 * it with their directory data (weekly hours other than today inferred).
 */
export const fuelStations: FuelStation[] = [
    {
        slug: 'mansour',
        id: 'FS-001',
        name: { ar: 'محطة وقود المنصور', en: 'Al-Mansour Fuel Station' },
        governorate: 'baghdad',
        area: { ar: 'المنصور', en: 'Al-Mansour' },
        street: { ar: 'شارع الأميرات', en: 'Al-Amirat St' },
        address: {
            ar: 'شارع الأميرات، المنصور، بغداد',
            en: 'Al-Amirat St, Al-Mansour, Baghdad',
        },
        fuels: ['regular', 'premium', 'diesel'],
        hours: week('06:00', '23:00', ['12:00', '22:00']),
    },
    {
        slug: 'shatt',
        id: 'FS-002',
        name: { ar: 'محطة وقود الشط', en: 'Al-Shatt Fuel Station' },
        governorate: 'basra',
        area: { ar: 'العشار', en: 'Al-Ashar' },
        street: { ar: 'شارع الكورنيش', en: 'Corniche St' },
        address: {
            ar: 'شارع الكورنيش، العشار، البصرة',
            en: 'Corniche St, Al-Ashar, Basra',
        },
        fuels: ['regular', 'diesel'],
        hours: Array.from({ length: 7 }, (): DayHours => ({ mode: 'allDay' })),
    },
    {
        slug: 'mosul',
        id: 'FS-003',
        name: { ar: 'محطة وقود الموصل', en: 'Mosul Fuel Station' },
        governorate: 'nineveh',
        area: { ar: 'الموصل', en: 'Mosul' },
        street: { ar: 'حي الزهور', en: 'Al-Zuhour' },
        address: {
            ar: 'حي الزهور، الموصل، نينوى',
            en: 'Al-Zuhour, Mosul, Nineveh',
        },
        fuels: ['regular', 'premium'],
        hours: week('14:00', '23:00'),
    },
];

export const stationGovernorates: Record<GovernorateKey, Localized> = {
    baghdad: governorates.baghdad,
    basra: governorates.basra,
    nineveh: governorates.nineveh,
    erbil: governorates.erbil,
};

/** Is the station open at the preview moment? */
export function isOpenAt(
    hours: WeekSchedule,
    at: { day: number; time: string } = PREVIEW,
): boolean {
    const today = hours[at.day];

    if (today.mode === 'allDay') {
        return true;
    }

    return (
        today.mode === 'open' && today.open <= at.time && at.time < today.close
    );
}
