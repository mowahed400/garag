import type { RouteDefinition } from '@/wayfinder';
import type { IconName } from '@/components/admin/AppIcon.vue';
import type { TranslationKey } from '@/i18n';
import { analytics, auditLog, dashboard } from '@/routes';
import { index as companies } from '@/routes/companies';
import { overview as finance } from '@/routes/finance';
import { index as fines } from '@/routes/fines';
import { index as fuelStations } from '@/routes/fuel-stations';
import { index as garages } from '@/routes/garages';
import { index as invoices } from '@/routes/invoices';
import { index as messages } from '@/routes/messages';
import { index as roles } from '@/routes/roles';
import { index as subscriptions } from '@/routes/subscriptions';
import { index as support } from '@/routes/support';
import { index as team } from '@/routes/team';
import { index as users } from '@/routes/users';
import { index as website } from '@/routes/website';

export type AdminNavItem = {
    label: TranslationKey;
    icon: IconName;
    href: RouteDefinition<'get'>;
    /** Extra URL prefixes that keep this item active (sub-pages). */
    matches?: string[];
};

export type AdminNavGroup = {
    label: TranslationKey;
    items: AdminNavItem[];
};

/** Sidebar of every admin screen, in the order of the Figma design. */
export const adminNav: AdminNavGroup[] = [
    {
        label: 'nav.group.platform',
        items: [
            { label: 'nav.overview', icon: 'home', href: dashboard() },
            { label: 'nav.analytics', icon: 'filter', href: analytics() },
            { label: 'nav.users', icon: 'user', href: users() },
            { label: 'nav.companies', icon: 'shield', href: companies() },
            { label: 'nav.garages', icon: 'parking', href: garages() },
            {
                label: 'nav.fuelStations',
                icon: 'fuel-pump',
                href: fuelStations(),
            },
            { label: 'nav.team', icon: 'pin', href: team() },
        ],
    },
    {
        label: 'nav.group.operations',
        items: [
            { label: 'nav.finance', icon: 'wallet', href: finance() },
            {
                label: 'nav.subscriptions',
                icon: 'card',
                href: subscriptions(),
            },
            { label: 'nav.invoices', icon: 'ticket', href: invoices() },
            { label: 'nav.fines', icon: 'warning', href: fines() },
        ],
    },
    {
        label: 'nav.group.admin',
        items: [
            // Not in the design: setup of the public website.
            { label: 'nav.website', icon: 'globe', href: website.get() },
            { label: 'nav.support', icon: 'message', href: support() },
            { label: 'nav.messages', icon: 'bell', href: messages() },
            { label: 'nav.roles', icon: 'shield', href: roles() },
            { label: 'nav.auditLog', icon: 'clock', href: auditLog() },
        ],
    },
];
