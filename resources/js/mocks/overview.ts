import type { BadgeTone } from '@/components/admin/StatusBadge.vue';
import type { Localized, TranslationKey } from '@/i18n';
import { sources } from './common';

// نظرة عامة (Figma 23:765)

export const overviewTasks = {
    garageApprovals: 5,
    pendingTickets: 12,
    overdueInvoices: 7,
    pendingTransfer: {
        amount: 275_000,
        company: { ar: 'شركة المنصور', en: 'Al-Mansour Company' } as Localized,
        settlement: 'ST-0711',
    },
};

export const overviewKpis = {
    registeredUsers: 12_480,
    signupsInPeriod: 482,
    activeGarages: 48,
    totalGarages: 56,
    garagesInReviewOrSuspended: 8,
    garageIncomeMillions: 42.8,
    platformRevenueMillions: 5.6,
};

export type ActivityRow = {
    event: Localized;
    source: Localized;
    time: string;
    status: { label: TranslationKey; tone: BadgeTone };
};

export const latestActivity: ActivityRow[] = [
    {
        event: { ar: 'تسجيل سائق جديد', en: 'New driver sign-up' },
        source: sources.mawqif,
        time: '10:42',
        status: { label: 'status.completed', tone: 'success' },
    },
    {
        event: { ar: 'إضافة كراج الشط', en: 'Al-Shatt garage added' },
        source: sources.companiesPortal,
        time: '10:20',
        status: { label: 'status.inReview', tone: 'warning' },
    },
    {
        event: {
            ar: 'إصدار مخالفة VI-00631',
            en: 'Violation VI-00631 issued',
        },
        source: sources.garajy,
        time: '10:32',
        status: { label: 'status.unpaid', tone: 'warning' },
    },
];

/** Daily collected garage income, last 7 days (million IQD). */
export const garageIncomeTrend = [
    { date: '2025-05-18', millions: 1 },
    { date: '2025-05-19', millions: 1.3 },
    { date: '2025-05-20', millions: 1 },
    { date: '2025-05-21', millions: 1.4 },
    { date: '2025-05-22', millions: 1.3 },
    { date: '2025-05-23', millions: 1.8 },
    { date: '2025-05-24', millions: 1.9 },
];
