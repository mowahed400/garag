import type { InertiaLinkProps } from '@inertiajs/vue3';
import type { TranslationKey } from '@/i18n';
import { home } from '@/routes';
import {
    apps,
    explore,
    governorates,
    privacy,
    services,
    terms,
    why,
} from '@/routes/site';
import {
    login as garageLogin,
    register as garageRegister,
} from '@/routes/site/garage';

export type SiteLink = {
    label: TranslationKey;
    href: NonNullable<InertiaLinkProps['href']>;
    /** Path prefix that also marks the link active (e.g. every /explore/…). */
    activePrefix?: string;
};

/** Website links (Figma 12:69), Arabic reading order. */
export const siteNav: SiteLink[] = [
    { label: 'site.nav.home', href: home() },
    {
        label: 'site.nav.explore',
        href: explore('baghdad'),
        activePrefix: '/explore',
    },
    { label: 'site.nav.services', href: services() },
    { label: 'site.nav.governorates', href: governorates() },
    { label: 'site.nav.why', href: why() },
    { label: 'site.nav.apps', href: apps() },
];

/** Website footer columns (Figma 12:383), Arabic reading order. */
export const footerColumns: { title: TranslationKey; links: SiteLink[] }[] = [
    {
        title: 'site.footer.explore',
        links: [
            { label: 'site.footer.servicesGovernorates', href: services() },
            { label: 'site.footer.apps', href: apps() },
        ],
    },
    {
        title: 'site.footer.owners',
        links: [
            { label: 'site.footer.register', href: garageRegister() },
            { label: 'site.footer.dashboard', href: garageLogin() },
        ],
    },
    {
        title: 'site.footer.legal',
        links: [
            { label: 'site.footer.privacy', href: privacy() },
            { label: 'site.footer.terms', href: terms() },
        ],
    },
];

export { garageLogin, garageRegister };
