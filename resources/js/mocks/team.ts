import type { BadgeTone } from '@/components/admin/StatusBadge.vue';
import type { Localized, TranslationKey } from '@/i18n';
import { garageNames, governorates } from './common';
import { owners } from './companies';

// Team & supervisors (23:1630 + tabs 25:2545, 25:2786), team member profile (23:1738).

type Badge = { label: TranslationKey; tone: BadgeTone };

export type TeamKind = 'staff' | 'supervisor';

export const teamStatus = {
    onShift: { label: 'status.onShift', tone: 'success' },
    onRound: { label: 'status.onRound', tone: 'brand' },
    activeF: { label: 'team.status.activeF', tone: 'success' },
    awaitingActivation: {
        label: 'team.status.awaitingActivation',
        tone: 'warning',
    },
} satisfies Record<string, Badge>;

export const teamKpis = {
    staff: 214,
    garages: 48,
    supervisors: 36,
    onShift: 128,
};

const mansourRoute = { ar: 'مسار المنصور', en: 'Al-Mansour route' };

export type TeamMember = {
    id: string;
    name: Localized;
    kind: TeamKind;
    role: TranslationKey;
    /** Garage (staff) or round route (supervisors). */
    place: Localized;
    governorate: Localized;
    shift: [string, string];
    status: keyof typeof teamStatus;
};

/** All rows of the team members table, in the design's order. */
export const teamMembers: TeamMember[] = [
    {
        id: 'SP-014',
        name: { ar: 'حيدر علي', en: 'Haider Ali' },
        kind: 'staff',
        role: 'role.garageStaff',
        place: garageNames.mansour,
        governorate: governorates.baghdad,
        shift: ['07:00', '15:00'],
        status: 'onShift',
    },
    {
        id: 'IN-032',
        name: { ar: 'حسن جاسم', en: 'Hassan Jassim' },
        kind: 'supervisor',
        role: 'role.supervisor',
        place: mansourRoute,
        governorate: governorates.baghdad,
        shift: ['08:00', '16:00'],
        status: 'onRound',
    },
    {
        id: 'OP-062',
        name: { ar: 'مريم حسن', en: 'Maryam Hassan' },
        kind: 'staff',
        role: 'role.garageManagerF',
        place: garageNames.karrada,
        governorate: governorates.baghdad,
        shift: ['08:00', '16:00'],
        status: 'activeF',
    },
    {
        id: 'OP-081',
        name: { ar: 'عمر كريم', en: 'Omar Karim' },
        kind: 'staff',
        role: 'role.garageStaff',
        place: garageNames.shatt,
        governorate: governorates.basra,
        shift: ['08:00', '16:00'],
        status: 'awaitingActivation',
    },
];

export type MemberProfile = {
    route: Localized;
    scope: Localized;
    visits: { done: number; planned: number };
    violationsToday: number;
    organisation: Localized;
    accountActive: boolean;
    todayVisits: {
        place: Localized;
        time: string;
        vehicles: number | null;
        result: Badge;
    }[];
};

/** Only Hassan Jassim (IN-032) has a detailed profile in the design. */
export const memberProfiles: Record<string, MemberProfile> = {
    'IN-032': {
        route: mansourRoute,
        scope: {
            ar: 'شارع الرواد + كراج المنصور',
            en: 'Al-Rowad St + Al-Mansour Garage',
        },
        visits: { done: 2, planned: 4 },
        violationsToday: 3,
        organisation: owners.mansour,
        accountActive: true,
        todayVisits: [
            {
                place: garageNames.mansour,
                time: '09:40',
                vehicles: 12,
                result: { label: 'team.visit.completed', tone: 'success' },
            },
            {
                place: { ar: 'شارع الأميرات', en: 'Al-Amirat St' },
                time: '10:15',
                vehicles: 7,
                result: { label: 'team.visit.completed', tone: 'success' },
            },
            {
                place: { ar: 'شارع الرواد', en: 'Al-Rowad St' },
                time: '11:00',
                vehicles: null,
                result: { label: 'team.visit.scheduled', tone: 'brand' },
            },
        ],
    },
};
