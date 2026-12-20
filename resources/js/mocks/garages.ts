import type { BadgeTone } from '@/components/admin/StatusBadge.vue';
import type { Localized, TranslationKey } from '@/i18n';
import jadriyaPhoto from '@/assets/garages/jadriya.jpg';
import karradaPhoto from '@/assets/garages/karrada.jpg';
import mansourPhoto from '@/assets/garages/mansour.jpg';
import nahrPhoto from '@/assets/garages/nahr.jpg';
import shattPhoto from '@/assets/garages/shatt.jpg';
import { garageNames, governorates } from './common';
import type { PlanKey } from './companies';
import { owners } from './companies';

// الكراجات (23:1306), تفاصيل الكراج (23:1414 + tabs), ملف كراج … (25:5097–25:5826).
// Photos are cropped from the Figma frame exports (design/*.png).

type Badge = { label: TranslationKey; tone: BadgeTone };

export type GarageSlug = 'mansour' | 'karrada' | 'jadriya' | 'shatt' | 'nahr';

export const garageStatus = {
    open: { label: 'garages.status.open', tone: 'success' },
    pending: { label: 'garages.status.pending', tone: 'warning' },
    suspended: { label: 'garages.status.suspended', tone: 'danger' },
} satisfies Record<string, Badge>;

export const garagesKpis = {
    registered: 56,
    operating: 48,
    pending: 5,
    suspended: 3,
};

/** Garage directory rows. Mansour opens تفاصيل الكراج, the others ملف كراج. */
export const garageDirectory: {
    slug: GarageSlug;
    name: Localized;
    owner: Localized;
    governorate: Localized;
    occupied: number;
    capacity: number;
    todayIncome: number | null;
    plan: PlanKey;
    status: keyof typeof garageStatus;
}[] = [
    {
        slug: 'mansour',
        name: garageNames.mansour,
        owner: owners.mansour,
        governorate: governorates.baghdad,
        occupied: 80,
        capacity: 100,
        todayIncome: 620_000,
        plan: 'pro',
        status: 'open',
    },
    {
        slug: 'karrada',
        name: garageNames.karrada,
        owner: owners.mansour,
        governorate: governorates.baghdad,
        occupied: 56,
        capacity: 80,
        todayIncome: 430_000,
        plan: 'pro',
        status: 'open',
    },
    {
        slug: 'jadriya',
        name: garageNames.jadriya,
        owner: owners.mansour,
        governorate: governorates.baghdad,
        occupied: 40,
        capacity: 60,
        todayIncome: 235_000,
        plan: 'pro',
        status: 'open',
    },
    {
        slug: 'shatt',
        name: garageNames.shatt,
        owner: owners.shattGroup,
        governorate: governorates.basra,
        occupied: 0,
        capacity: 90,
        todayIncome: null,
        plan: 'basic',
        status: 'pending',
    },
    {
        slug: 'nahr',
        name: garageNames.nahr,
        owner: owners.karradaMunicipality,
        governorate: governorates.baghdad,
        occupied: 0,
        capacity: 40,
        todayIncome: null,
        plan: 'enterprise',
        status: 'suspended',
    },
];

export const DAYS: TranslationKey[] = [
    'day.sat',
    'day.sun',
    'day.mon',
    'day.tue',
    'day.wed',
    'day.thu',
    'day.fri',
];

/** Opening hours per day (Sat → Fri); null = غير متاح. */
export type WeekHours = ([string, string] | null)[];

const week = (
    open: string,
    close: string,
    friday?: [string, string],
): WeekHours => [
    ...Array.from({ length: 6 }, () => [open, close] as [string, string]),
    friday ?? [open, close],
];
const closedWeek: WeekHours = Array.from({ length: 7 }, () => null);

export type Branch = { name: Localized; spots: number; address: Localized };

const branches = {
    mansour: {
        name: garageNames.mansour,
        spots: 100,
        address: { ar: 'شارع الأميرات، بغداد', en: 'Al-Amirat St, Baghdad' },
    },
    karrada: {
        name: garageNames.karrada,
        spots: 80,
        address: { ar: 'شارع ٦٢، بغداد', en: '62nd St, Baghdad' },
    },
    jadriya: {
        name: garageNames.jadriya,
        spots: 60,
        address: { ar: 'شارع الجامعة، بغداد', en: 'University St, Baghdad' },
    },
} satisfies Record<string, Branch>;

export type OperatingProfile = {
    status: keyof typeof garageStatus;
    capacity: number;
    inside: number;
    available: number;
    floors: number;
    manager: Localized;
};

/** The profile pages share one operating profile in the design (flagged). */
const sharedProfile: OperatingProfile = {
    status: 'open',
    capacity: 60,
    inside: 40,
    available: 20,
    floors: 1,
    manager: { ar: 'علي ناصر', en: 'Ali Nasser' },
};

export type GarageProfile = {
    name: Localized;
    owner: Localized;
    address: Localized;
    photo: string;
    photoCaption: TranslationKey;
    mapAddress: Localized;
    mapLabel: Localized;
    mapNote: TranslationKey;
    profile: OperatingProfile;
    equipment: {
        covered: boolean;
        cctv: boolean;
        insurance: boolean;
        ev: boolean;
    };
    hours: WeekHours;
    hoursNote: TranslationKey;
    branches: Branch[];
};

const equipment = { covered: true, cctv: true, insurance: false, ev: false };

/** ملف كراج: one template, four data variants (الشط and النهر are not operating). */
export const garageProfiles: Record<
    Exclude<GarageSlug, 'mansour'>,
    GarageProfile
> = {
    karrada: {
        name: garageNames.karrada,
        owner: owners.mansour,
        address: { ar: 'شارع ٦٢، بغداد', en: '62nd St, Baghdad' },
        photo: karradaPhoto,
        photoCaption: 'garage.photoCaption',
        mapAddress: {
            ar: 'شارع ٦٢، الكرادة، بغداد',
            en: '62nd St, Karrada, Baghdad',
        },
        mapLabel: {
            ar: 'كراج الكرادة · شارع ٦٢',
            en: 'Al-Karrada Garage · 62nd St',
        },
        mapNote: 'garage.mapNote',
        profile: sharedProfile,
        equipment,
        hours: week('07:00', '22:00', ['14:00', '22:00']),
        hoursNote: 'garage.hoursIllustrative',
        branches: [branches.mansour, branches.jadriya],
    },
    jadriya: {
        name: garageNames.jadriya,
        owner: owners.mansour,
        address: { ar: 'شارع الجامعة، بغداد', en: 'University St, Baghdad' },
        photo: jadriyaPhoto,
        photoCaption: 'garage.photoCaptionMawqif',
        mapAddress: {
            ar: 'شارع الجامعة، الجادرية، بغداد',
            en: 'University St, Jadriya, Baghdad',
        },
        mapLabel: {
            ar: 'كراج الجادرية · شارع الجامعة',
            en: 'Al-Jadriya Garage · University St',
        },
        mapNote: 'garage.mapNote',
        profile: sharedProfile,
        equipment,
        hours: week('08:00', '23:00'),
        hoursNote: 'garage.hoursIllustrative',
        branches: [branches.mansour, branches.karrada],
    },
    shatt: {
        name: garageNames.shatt,
        owner: owners.shattGroup,
        address: { ar: 'شارع الكورنيش، البصرة', en: 'Corniche St, Basra' },
        photo: shattPhoto,
        photoCaption: 'garage.photoCaption',
        mapAddress: { ar: 'شارع الكورنيش، البصرة', en: 'Corniche St, Basra' },
        mapLabel: {
            ar: 'كراج الشط · شارع الكورنيش',
            en: 'Al-Shatt Garage · Corniche St',
        },
        mapNote: 'garage.mapNote',
        profile: sharedProfile,
        equipment,
        hours: closedWeek,
        hoursNote: 'garage.hoursClosed',
        branches: [],
    },
    nahr: {
        name: garageNames.nahr,
        owner: owners.karradaMunicipality,
        address: { ar: 'بغداد', en: 'Baghdad' },
        photo: nahrPhoto,
        photoCaption: 'garage.photoCaption',
        mapAddress: {
            ar: 'بغداد · العنوان التفصيلي غير مسجّل',
            en: 'Baghdad · detailed address not recorded',
        },
        mapLabel: { ar: 'كراج النهر · بغداد', en: 'Al-Nahr Garage · Baghdad' },
        mapNote: 'garage.mapNoteCity',
        profile: sharedProfile,
        equipment,
        hours: closedWeek,
        hoursNote: 'garage.hoursClosed',
        branches: [],
    },
};

export type ParkingSession = {
    plate: Localized;
    booking: string | null;
    entry: string;
    exit: string | null;
    fee: number;
    method: TranslationKey | null;
    commission: { amount: number; rate: number } | null;
    status: Badge;
};

/** تفاصيل الكراج: كراج المنصور (G-001), the only garage with the tabbed view. */
export const mansour = {
    id: 'G-001',
    name: garageNames.mansour,
    owner: owners.mansour,
    address: branches.mansour.address,
    photo: mansourPhoto,
    todayIncome: 620_000,
    occupancyPercent: 80,
    capacity: 100,
    inside: 80,
    available: 20,
    staff: 8,
    hours: week('07:00', '23:00'),
    profile: {
        status: 'open',
        capacity: 100,
        inside: 80,
        available: 20,
        floors: 3,
        manager: { ar: 'حيدر كاظم', en: 'Haider Kadhim' },
    } as OperatingProfile,
    branches: [branches.karrada, branches.jadriya],
    /** Daily income, last 7 days (thousand IQD). */
    incomeTrend: [350, 384, 356, 434, 477, 508, 620].map((thousands, i) => ({
        date: `2025-05-${18 + i}`,
        thousands,
    })),
    movements: [
        {
            booking: 'BK-20431',
            time: '2025-05-24T10:32',
            amount: 5_000,
            status: { label: 'status.paid', tone: 'success' } as Badge,
        },
    ],
    currentVehicles: <ParkingSession[]>[
        {
            plate: { ar: 'بغداد ٢١ ب ٤٨٢١', en: 'Baghdad 21 B 4821' },
            booking: 'BK-20431',
            entry: '10:32',
            exit: null,
            fee: 5_000,
            method: 'garage.method.card' as TranslationKey,
            commission: { amount: 100, rate: 2 },
            status: { label: 'status.paid', tone: 'success' } as Badge,
        },
        {
            plate: { ar: 'بغداد ٢٢ أ ٦١٧٤', en: 'Baghdad 22 A 6174' },
            booking: null,
            entry: '09:40',
            exit: null,
            fee: 0,
            method: null,
            commission: null,
            status: {
                label: 'status.awaitingPayment',
                tone: 'warning',
            } as Badge,
        },
    ],
    previousVehicles: <ParkingSession[]>[
        {
            plate: { ar: 'بغداد ٢١ د ٣٧٣٩', en: 'Baghdad 21 D 3739' },
            booking: null,
            entry: '08:45',
            exit: '09:15',
            fee: 3_000,
            method: 'garage.method.cash' as TranslationKey,
            commission: { amount: 60, rate: 2 },
            status: { label: 'status.paid', tone: 'success' } as Badge,
        },
        {
            plate: { ar: 'بغداد ٢٢ أ ٥٠٤٨', en: 'Baghdad 22 A 5048' },
            booking: 'BK-20407',
            entry: '08:10',
            exit: '09:30',
            fee: 4_000,
            method: 'garage.method.cash' as TranslationKey,
            commission: { amount: 80, rate: 2 },
            status: { label: 'status.paid', tone: 'success' } as Badge,
        },
        {
            plate: { ar: 'بغداد ٢١ ج ٢١٠٦', en: 'Baghdad 21 J 2106' },
            booking: 'BK-20398',
            entry: '07:50',
            exit: '08:40',
            fee: 2_500,
            method: 'garage.method.electronic' as TranslationKey,
            commission: { amount: 50, rate: 2 },
            status: { label: 'status.paid', tone: 'success' } as Badge,
        },
    ],
    previousSample: { sessions: 3, fees: 9_500, commission: 190 },
    team: [
        {
            name: { ar: 'حيدر علي', en: 'Haider Ali' },
            id: 'SP-014',
            role: 'role.garageStaff' as TranslationKey,
            shift: ['07:00', '15:00'],
            status: { label: 'status.onShift', tone: 'success' } as Badge,
        },
        {
            name: { ar: 'حسن جاسم', en: 'Hassan Jassim' },
            id: 'IN-032',
            role: 'role.supervisor' as TranslationKey,
            shift: ['08:00', '16:00'],
            status: { label: 'status.onRound', tone: 'brand' } as Badge,
        },
    ],
    subscription: {
        plan: 'pro' as PlanKey,
        renewal: '2025-06-24',
        cap: 300,
        monthlyFee: 150_000,
        commissionRate: 2,
    },
    invoices: [
        {
            ref: 'INV-02541',
            due: '2025-05-24',
            amount: 150_000,
            status: { label: 'status.paidF', tone: 'success' } as Badge,
        },
    ],
};

// إضافة كراج / تعديل الكراج wizard (23:1522, 25:2176, 25:2361).

/** Managers offered in "المدير المسؤول" (names used across the garage screens). */
export const garageManagers = {
    omar: { ar: 'عمر كريم', en: 'Omar Karim' },
    ali: sharedProfile.manager,
    haider: { ar: 'حيدر كاظم', en: 'Haider Kadhim' },
} satisfies Record<string, Localized>;

export type OwnerKey = keyof typeof owners;
export type GovernorateKey = 'baghdad' | 'basra' | 'nineveh' | 'erbil';
export type ManagerKey = keyof typeof garageManagers;
export type SiteType = 'private' | 'municipal';
export type ContractMode = 'upload' | 'template' | 'none';
export const EQUIPMENT_KEYS = ['cctv', 'ev', 'insurance', 'guards'] as const;
export type EquipmentKey = (typeof EQUIPMENT_KEYS)[number];

/** Prefill for تعديل الكراج: each garage's data as shown on its screens. */
export type GarageWizardSeed = {
    owner: OwnerKey;
    name: Localized;
    address: Localized;
    governorate: GovernorateKey;
    floors: number;
    spots: number;
    status: keyof typeof garageStatus;
    manager: ManagerKey;
    siteType: SiteType;
    equipment: Record<EquipmentKey, boolean>;
    plan: PlanKey;
};

const seed = (
    slug: GarageSlug,
    rest: Pick<GarageWizardSeed, 'governorate' | 'manager' | 'floors'> &
        Partial<GarageWizardSeed>,
): GarageWizardSeed => {
    const row = garageDirectory.find((g) => g.slug === slug)!;
    const profile = slug === 'mansour' ? null : garageProfiles[slug];
    const owner = (Object.keys(owners) as OwnerKey[]).find(
        (key) => owners[key] === row.owner,
    )!;

    return {
        owner,
        name: row.name,
        address: profile?.address ?? branches.mansour.address,
        spots: row.capacity,
        status: row.status,
        // Municipality-owned garages are street parking (inferred).
        siteType: owner === 'karradaMunicipality' ? 'municipal' : 'private',
        equipment: {
            cctv: equipment.cctv,
            ev: equipment.ev,
            insurance: equipment.insurance,
            guards: false,
        },
        plan: row.plan,
        ...rest,
    };
};

export const garageWizardSeeds: Record<GarageSlug, GarageWizardSeed> = {
    mansour: seed('mansour', {
        governorate: 'baghdad',
        manager: 'haider',
        floors: mansour.profile.floors,
    }),
    karrada: seed('karrada', {
        governorate: 'baghdad',
        manager: 'ali',
        floors: sharedProfile.floors,
    }),
    jadriya: seed('jadriya', {
        governorate: 'baghdad',
        manager: 'ali',
        floors: sharedProfile.floors,
    }),
    shatt: seed('shatt', {
        governorate: 'basra',
        manager: 'ali',
        floors: sharedProfile.floors,
    }),
    nahr: seed('nahr', {
        governorate: 'baghdad',
        manager: 'ali',
        floors: sharedProfile.floors,
    }),
};
