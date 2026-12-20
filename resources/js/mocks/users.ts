import type { BadgeTone } from '@/components/admin/StatusBadge.vue';
import type { Localized, TranslationKey } from '@/i18n';
import { garageNames, governorates, sources } from './common';

// المستخدمون (Figma 23:982) and ملف المستخدم (23:1090, 23:5700–23:6494)

export type UserStatus = 'active' | 'unverified' | 'suspended';

export const userStatus: Record<
    UserStatus,
    { label: TranslationKey; tone: BadgeTone }
> = {
    active: { label: 'users.status.active', tone: 'success' },
    unverified: { label: 'users.status.unverified', tone: 'warning' },
    suspended: { label: 'users.status.suspended', tone: 'danger' },
};

export type UserRow = {
    id: string;
    name: Localized;
    governorate: Localized;
    registered: string;
    source: Localized;
    status: UserStatus;
};

export const usersKpis = {
    totalAccounts: 12_480,
    registeredInPeriod: 482,
    registeredToday: 73,
    topGovernorate: governorates.baghdad,
    topGovernorateSignups: 234,
};

export const usersPagination = {
    from: 1,
    to: 5,
    total: 482,
    page: 1,
    pages: 97,
};

export const users: UserRow[] = [
    {
        id: 'U-10428',
        name: { ar: 'نور علي حسن', en: 'Noor Ali Hassan' },
        governorate: governorates.baghdad,
        registered: '2025-05-24',
        source: sources.mawqif,
        status: 'active',
    },
    {
        id: 'U-10425',
        name: { ar: 'زينب كريم', en: 'Zainab Kareem' },
        governorate: governorates.basra,
        registered: '2025-05-24',
        source: sources.website,
        status: 'active',
    },
    {
        id: 'U-10398',
        name: { ar: 'عمر أحمد', en: 'Omar Ahmed' },
        governorate: governorates.nineveh,
        registered: '2025-05-23',
        source: sources.mawqif,
        status: 'unverified',
    },
    {
        id: 'U-10354',
        name: { ar: 'مريم عباس', en: 'Maryam Abbas' },
        governorate: governorates.baghdad,
        registered: '2025-05-22',
        source: sources.mawqif,
        status: 'active',
    },
    {
        id: 'U-10341',
        name: { ar: 'علي ناصر', en: 'Ali Nasser' },
        governorate: governorates.erbil,
        registered: '2025-05-21',
        source: sources.website,
        status: 'suspended',
    },
];

type Badge = { label: TranslationKey; tone: BadgeTone };

export type UserProfile = {
    phone: string;
    email: string;
    usage: {
        garages: number;
        sessions: number;
        openFines: number;
        openFinesAmount: number;
    };
    vehicles: {
        plate: Localized;
        model: Localized;
        lastGarage: Localized;
        lastUsed: string;
        status: Badge;
    }[];
    bookings: {
        id: string;
        garage: Localized;
        amount: number;
        status: Badge;
    }[];
    fines: {
        id: string;
        plate: Localized;
        location: Localized;
        issued: string;
        amount: number;
        status: Badge;
    }[];
    payments: {
        reference: string;
        garage: Localized;
        booking: string;
        amount: number;
        status: Badge;
    }[];
};

const plates = {
    corolla: { ar: 'بغداد ٢١ ب ٤٨٢١', en: 'Baghdad 21 B 4821' },
    elantra: { ar: 'بغداد ٢١ د ٣٧٣٩', en: 'Baghdad 21 D 3739' },
} satisfies Record<string, Localized>;

const paid: Badge = { label: 'users.bookings.paid', tone: 'success' };

/** Only U-10428 (نور علي حسن) has a detailed profile in the design. */
export const userProfiles: Record<string, UserProfile> = {
    'U-10428': {
        phone: '+964 770 000 1042',
        email: 'noor.ali@example.test',
        usage: {
            garages: 3,
            sessions: 4,
            openFines: 1,
            openFinesAmount: 15_000,
        },
        vehicles: [
            {
                plate: plates.corolla,
                model: { ar: 'تويوتا كورولا', en: 'Toyota Corolla' },
                lastGarage: garageNames.mansour,
                lastUsed: '2025-05-24T10:32',
                status: { label: 'users.vehicles.openFine', tone: 'warning' },
            },
            {
                plate: plates.elantra,
                model: { ar: 'هيونداي إلنترا', en: 'Hyundai Elantra' },
                lastGarage: garageNames.jadriya,
                lastUsed: '2025-05-24T09:20',
                status: { label: 'users.vehicles.noFines', tone: 'success' },
            },
        ],
        bookings: [
            {
                id: 'BK-20431',
                garage: garageNames.mansour,
                amount: 5_000,
                status: paid,
            },
            {
                id: 'BK-20405',
                garage: garageNames.jadriya,
                amount: 3_000,
                status: { label: 'users.bookings.completed', tone: 'success' },
            },
        ],
        fines: [
            {
                id: 'VI-00631',
                plate: plates.corolla,
                location: garageNames.mansour,
                issued: '2025-05-24T10:32',
                amount: 15_000,
                status: { label: 'status.unpaid', tone: 'warning' },
            },
        ],
        payments: [
            {
                reference: 'BK-20431',
                garage: garageNames.mansour,
                booking: 'BK-20431',
                amount: 5_000,
                status: paid,
            },
            {
                reference: 'BK-20405',
                garage: garageNames.jadriya,
                booking: 'BK-20405',
                amount: 3_000,
                status: paid,
            },
        ],
    },
};
