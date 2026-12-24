import type { Localized } from '@/i18n';
import { governorates } from './common';

// Platform analytics (Figma 23:873)

export const analyticsPeriod = { from: '2025-04-25', to: '2025-05-24' };

export const analyticsKpis = {
    signups: 482,
    garagesAdded: 7,
    garagesRecentlyApproved: 5,
    occupancyPercent: 73,
    operatingIncomeMillions: 42.8,
};

/** New accounts per day (Mawqif + website). */
export const signupsByDay = [
    { date: '2025-05-18', count: 34 },
    { date: '2025-05-19', count: 49 },
    { date: '2025-05-20', count: 42 },
    { date: '2025-05-21', count: 56 },
    { date: '2025-05-22', count: 62 },
    { date: '2025-05-23', count: 59 },
    { date: '2025-05-24', count: 73 },
];

/** New accounts per governorate, last 30 days (design order). */
export const signupsByGovernorate: { governorate: Localized; count: number }[] =
    [
        { governorate: governorates.baghdad, count: 234 },
        { governorate: governorates.basra, count: 108 },
        { governorate: governorates.nineveh, count: 67 },
        { governorate: governorates.erbil, count: 44 },
        { governorate: governorates.other, count: 29 },
    ];

export const governorateIndicators: {
    governorate: Localized;
    activeGarages: number;
    occupancyPercent: number;
    incomeMillions: number;
}[] = [
    {
        governorate: governorates.baghdad,
        activeGarages: 26,
        occupancyPercent: 78,
        incomeMillions: 25.4,
    },
    {
        governorate: governorates.basra,
        activeGarages: 10,
        occupancyPercent: 69,
        incomeMillions: 8.9,
    },
    {
        governorate: governorates.nineveh,
        activeGarages: 7,
        occupancyPercent: 66,
        incomeMillions: 4.6,
    },
    {
        governorate: governorates.erbilAndOther,
        activeGarages: 5,
        occupancyPercent: 67,
        incomeMillions: 3.9,
    },
];
