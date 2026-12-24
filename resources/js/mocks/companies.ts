import type { BadgeTone } from '@/components/admin/StatusBadge.vue';
import type { Localized, TranslationKey } from '@/i18n';
import { governorates } from './common';

// Companies and municipalities (Figma 23:1198)

export type PlanKey = 'basic' | 'pro' | 'enterprise';
export const planLabel: Record<PlanKey, TranslationKey> = {
    basic: 'plan.basic',
    pro: 'plan.pro',
    enterprise: 'plan.enterprise',
};

/** Plan terms (add garage, subscription selection, 25:2176). */
export const planDetails: Record<
    PlanKey,
    { monthlyFee: number; cap: number; commissionRate: number }
> = {
    basic: { monthlyFee: 75_000, cap: 100, commissionRate: 2.5 },
    pro: { monthlyFee: 150_000, cap: 300, commissionRate: 2 },
    enterprise: { monthlyFee: 350_000, cap: 1_000, commissionRate: 1.5 },
};

export const owners = {
    mansour: { ar: 'شركة المنصور', en: 'Al-Mansour Company' },
    karradaMunicipality: { ar: 'بلدية الكرادة', en: 'Karrada Municipality' },
    shattGroup: { ar: 'مجموعة الشط', en: 'Al-Shatt Group' },
    nineveh: { ar: 'إدارة مواقف نينوى', en: 'Nineveh Parking Authority' },
} satisfies Record<string, Localized>;

export const companiesKpis = {
    registered: 21,
    active: 19,
    municipal: 4,
    websiteRequests: 6,
};

export const companies: {
    name: Localized;
    type: 'company' | 'municipality';
    governorate: Localized;
    garages: number;
    plan: PlanKey;
    status: { label: TranslationKey; tone: BadgeTone };
}[] = [
    {
        name: owners.mansour,
        type: 'company',
        governorate: governorates.baghdad,
        garages: 3,
        plan: 'pro',
        status: { label: 'companies.status.active', tone: 'success' },
    },
    {
        name: owners.karradaMunicipality,
        type: 'municipality',
        governorate: governorates.baghdad,
        garages: 5,
        plan: 'enterprise',
        status: { label: 'companies.status.active', tone: 'success' },
    },
    {
        name: owners.shattGroup,
        type: 'company',
        governorate: governorates.basra,
        garages: 2,
        plan: 'basic',
        status: { label: 'companies.status.inReview', tone: 'warning' },
    },
    {
        name: owners.nineveh,
        type: 'municipality',
        governorate: governorates.nineveh,
        garages: 4,
        plan: 'enterprise',
        status: { label: 'companies.status.active', tone: 'success' },
    },
];
